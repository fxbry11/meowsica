const RPC = require('discord-rpc');

const CLIENT_ID = '1565168382158840088';

// Imagen subida a Discord Developer Portal
const DISCORD_IMAGE = 'chrislody-icon';

// Si la música queda en pausa este tiempo, se quita la actividad de Discord.
const CLEAR_AFTER_PAUSE_MS = 5 * 60 * 1000;

let client = null;
let connected = false;
let currentSong = null;
let pauseTimer = null;

function limit(text, fallback) {
  return String(text || fallback).slice(0, 128);
}

function buildActivity() {
  const assets = {
    large_image: DISCORD_IMAGE,
    large_text: 'Meowsica ♡'
  };

  // Sin canción: la app está abierta pero no suena nada.
  if (!currentSong) {
    return {
      type: 2,
      details: 'Escuchando música ♡',
      state: 'Meowsica abierto',
      assets,
      instance: false
    };
  }

  const details = limit(currentSong.title, 'Canción desconocida');
  const artist = limit(currentSong.artist, 'Artista desconocido');

  // En pausa: se muestra sin barra de progreso.
  if (currentSong.paused) {
    return {
      type: 2,
      details,
      state: limit(`⏸ En pausa · ${artist}`, 'En pausa'),
      assets,
      instance: false
    };
  }

  const activity = {
    type: 2,
    details,
    state: artist,
    assets,
    instance: false
  };

  // Con la duración conocida, Discord muestra la barra de progreso.
  if (currentSong.duration > 0) {
    const start = Date.now() - Math.round(currentSong.currentTime * 1000);

    activity.timestamps = {
      start,
      end: start + Math.round(currentSong.duration * 1000)
    };
  }

  return activity;
}

function schedulePauseClear() {
  clearTimeout(pauseTimer);
  pauseTimer = null;

  if (!currentSong || !currentSong.paused) return;

  pauseTimer = setTimeout(async () => {
    if (!client || !connected) return;

    try {
      await client.clearActivity();
    } catch (error) {
      console.warn('[Discord] No se pudo limpiar:', error.message);
    }
  }, CLEAR_AFTER_PAUSE_MS);
}

async function publishActivity() {
  if (!client || !connected) return;

  schedulePauseClear();

  const activity = buildActivity();

  try {
    // type: 2 = "Escuchando". La librería discord-rpc ignora el campo
    // "type" en setActivity(), así que enviamos la petición directamente.
    await client.request('SET_ACTIVITY', {
      pid: process.pid,
      activity
    });
  } catch (error) {
    // Si Discord rechaza el modo "Escuchando", usamos el método normal
    // para que al menos aparezca algo.
    console.warn(
      '[Discord] Falló el modo Escuchando:',
      error?.message || error
    );

    try {
      await client.setActivity({
        details: activity.details,
        state: activity.state,
        startTimestamp: activity.timestamps?.start,
        endTimestamp: activity.timestamps?.end,
        largeImageKey: DISCORD_IMAGE,
        largeImageText: 'Meowsica ♡',
        instance: false
      });
    } catch (fallbackError) {
      console.warn(
        '[Discord] No se pudo actualizar:',
        fallbackError.message
      );
    }
  }
}

async function startDiscordPresence() {
  if (client) return;

  try {
    const rpc = new RPC.Client({
      transport: 'ipc'
    });

    client = rpc;

    rpc.on('ready', () => {
      if (client !== rpc) return;

      connected = true;

      console.log('[Discord] Conectado correctamente.');

      publishActivity();
    });

    rpc.on('error', error => {
      console.warn(
        '[Discord] Error:',
        error.message
      );
    });

    await rpc.login({
      clientId: CLIENT_ID
    });

  } catch (error) {
    console.warn(
      '[Discord] No disponible:',
      error.message
    );

    connected = false;

    const oldClient = client;
    client = null;

    if (oldClient) {
      try {
        await oldClient.destroy();
      } catch (_) {}
    }
  }
}

function updateDiscordPresence(song) {
  if (!song || typeof song !== 'object') return;

  const currentTime = Number(song.currentTime);
  const duration = Number(song.duration);

  currentSong = {
    title: song.title,
    artist: song.artist,
    paused: Boolean(song.paused),
    currentTime: Number.isFinite(currentTime) && currentTime > 0
      ? currentTime
      : 0,
    duration: Number.isFinite(duration) && duration > 0
      ? duration
      : 0
  };

  publishActivity();
}

function stopDiscordPresence() {
  clearTimeout(pauseTimer);
  pauseTimer = null;

  connected = false;
  currentSong = null;

  const oldClient = client;
  client = null;

  if (oldClient) {
    Promise.resolve(
      oldClient.destroy()
    ).catch(() => {});
  }
}

module.exports = {
  startDiscordPresence,
  stopDiscordPresence,
  updateDiscordPresence
};