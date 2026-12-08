const { app, BrowserWindow, dialog, ipcMain, Menu } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('node:path');
const crypto = require('node:crypto');
const fs = require('node:fs/promises');
const {
  startDiscordPresence,
  stopDiscordPresence,
  updateDiscordPresence
} = require('./discord-presence');

const MUSIC_SETTINGS_FILE = 'music-settings.json';

const WINDOW_SETTINGS_FILE = 'window-settings.json';

async function readWindowSettings() {
  try {
    const filePath = path.join(
      app.getPath('userData'),
      WINDOW_SETTINGS_FILE
    );

    const content = await fs.readFile(filePath, 'utf8');
    const settings = JSON.parse(content);

    return {
      width: Number.isFinite(settings.width) ? settings.width : 1100,
      height: Number.isFinite(settings.height) ? settings.height : 750,
      x: Number.isFinite(settings.x) ? settings.x : undefined,
      y: Number.isFinite(settings.y) ? settings.y : undefined,
      maximized: settings.maximized === true
    };
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error('Error leyendo estado de ventana:', error);
    }

    return {
      width: 1100,
      height: 750,
      maximized: false
    };
  }
}

async function saveWindowSettings(settings) {
  try {
    const filePath = path.join(
      app.getPath('userData'),
      WINDOW_SETTINGS_FILE
    );

    await fs.writeFile(
      filePath,
      JSON.stringify(settings, null, 2),
      'utf8'
    );
  } catch (error) {
    console.error('Error guardando estado de ventana:', error);
  }
}


async function getSettingsPath() {
  return path.join(app.getPath('userData'), MUSIC_SETTINGS_FILE);
}

async function readMusicSettings() {
  try {
    const filePath = await getSettingsPath();
    const content = await fs.readFile(filePath, 'utf8');
    const settings = JSON.parse(content);

    const onlyStrings = (list) =>
      Array.isArray(list)
        ? list.filter(item => typeof item === 'string')
        : [];

    return {
      folders: onlyStrings(settings.folders),
      files: onlyStrings(settings.files)
    };
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error('Error leyendo configuración:', error);
    }

    return { folders: [], files: [] };
  }
}

async function saveMusicSettings(settings) {
  const filePath = await getSettingsPath();

  await fs.writeFile(
    filePath,
    JSON.stringify(settings, null, 2),
    'utf8'
  );
}

const { pathToFileURL } = require('node:url');



// ACTUALIZACIONES AUTOMATICAS (GitHub Releases)

function setupAutoUpdater(win) {
  // Solo funciona en la app instalada, no con "npm start".
  if (!app.isPackaged) return;

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on('error', (error) => {
    console.warn('[Updater] Error:', error?.message || error);
  });

  autoUpdater.on('update-available', (info) => {
    console.log('[Updater] Nueva versión disponible:', info.version);
  });

  autoUpdater.on('update-downloaded', async (info) => {
    if (win.isDestroyed()) return;

    const { response } = await dialog.showMessageBox(win, {
      type: 'info',
      buttons: ['Reiniciar ahora', 'Más tarde'],
      defaultId: 0,
      cancelId: 1,
      title: 'Actualización lista',
      message: `Meowsica ${info.version} está lista ♡`,
      detail: 'Se instalará al reiniciar. Si eliges "Más tarde", se instalará sola la próxima vez que cierres la app.'
    });

    if (response === 0) {
      autoUpdater.quitAndInstall();
    }
  });

  autoUpdater.checkForUpdates().catch((error) => {
    console.warn('[Updater] No se pudo buscar actualizaciones:', error.message);
  });
}

async function createWindow() {
  const saved = await readWindowSettings();

  const win = new BrowserWindow({
    width: Math.max(850, saved.width),
    height: Math.max(600, saved.height),
    ...(saved.x !== undefined && saved.y !== undefined
      ? { x: saved.x, y: saved.y }
      : {}),

    minWidth: 850,
    minHeight: 600,
    show: false,
    frame: false,
    backgroundColor: '#B8D8FF',
    icon: path.join(__dirname, 'assets', 'chrislody.ico'),

    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  Menu.setApplicationMenu(null);

  // Restaurar el estado anterior.
  if (saved.maximized) {
    win.maximize();
  }

  win.loadFile(path.join(__dirname, 'index.html'));

  setupAutoUpdater(win);

  win.once('ready-to-show', () => {
    if (!win.isDestroyed()) {
      win.show();
    }
  });

  // Respaldo por si ready-to-show tarda demasiado.
  setTimeout(() => {
    if (!win.isDestroyed() && !win.isVisible()) {
      win.show();
    }
  }, 3000);

  // Guardar el último tamaño y posición normales.
  // getNormalBounds() evita guardar las dimensiones
  // de pantalla completa como tamaño de ventana.
  let lastNormalBounds = win.getNormalBounds();

  const rememberNormalBounds = () => {
    if (
      !win.isDestroyed() &&
      !win.isMaximized() &&
      !win.isMinimized() &&
      !win.isFullScreen()
    ) {
      lastNormalBounds = win.getBounds();
    }
  };

  win.on('resize', rememberNormalBounds);
  win.on('move', rememberNormalBounds);

  // Guardar el estado cuando se cierre la ventana.
  win.on('close', (event) => {
    const settings = {
      width: lastNormalBounds.width,
      height: lastNormalBounds.height,
      x: lastNormalBounds.x,
      y: lastNormalBounds.y,
      maximized: win.isMaximized()
    };

    // Esperar a que termine de guardarse antes de cerrar.
    event.preventDefault();

    win.removeAllListeners('close');

    saveWindowSettings(settings).finally(() => {
      if (!win.isDestroyed()) {
        win.close();
      }
    });
  });
}

app.whenReady().then(() => {
  createWindow();
  startDiscordPresence();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('before-quit', () => {
  stopDiscordPresence();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// SELECCIONAR CARPETA

ipcMain.handle('select-music-folder', async () => {
  const result = await dialog.showOpenDialog({
    title: 'Selecciona tu carpeta de música ♡',
    properties: ['openDirectory']
  });

  if (result.canceled) {
    return null;
  }


const selectedFolder = result.filePaths[0];

const settings = await readMusicSettings();

if (!settings.folders.includes(selectedFolder)) {
  settings.folders.push(selectedFolder);
  await saveMusicSettings(settings);
}

return selectedFolder;

});

// FORMATOS DE AUDIO COMPATIBLES

const AUDIO_EXTENSIONS = new Set([
  '.mp3', '.flac', '.m4a', '.aac', '.wav', '.ogg', '.opus'
]);

function isAudioFile(name) {
  return AUDIO_EXTENSIONS.has(path.extname(name).toLowerCase());
}

// BUSCAR CANCIONES EN UNA CARPETA (incluye subcarpetas)

async function findAudioFiles(folder) {
  const results = [];

  let entries;

  try {
    entries = await fs.readdir(folder, { withFileTypes: true });
  } catch (error) {
    console.warn('No se pudo leer la carpeta:', folder, error.message);
    return results;
  }

  for (const entry of entries) {
    const fullPath = path.join(folder, entry.name);

    if (entry.isDirectory()) {
      const subfolderSongs = await findAudioFiles(fullPath);
      results.push(...subfolderSongs);
    } else if (entry.isFile() && isAudioFile(entry.name)) {
      results.push(fullPath);
    }
  }

  return results;
}

// MEMORIA DE METADATOS Y PORTADAS
// Así la app no vuelve a leer todos los archivos cada vez que se abre,
// y cada portada se guarda una sola vez en disco.

const CACHE_VERSION = 1;
const METADATA_CACHE_FILE = 'metadata-cache.json';

let metadataCache = null;
let cacheDirty = false;
let parseFilePromise = null;

function getParseFile() {
  if (!parseFilePromise) {
    parseFilePromise = import('music-metadata')
      .then(module => module.parseFile)
      .catch(error => {
        console.error('No se pudo cargar music-metadata:', error);
        return null;
      });
  }

  return parseFilePromise;
}

function getCachePath() {
  return path.join(app.getPath('userData'), METADATA_CACHE_FILE);
}

function getCoversFolder() {
  return path.join(app.getPath('userData'), 'covers');
}

async function loadMetadataCache() {
  if (metadataCache) return metadataCache;

  metadataCache = new Map();

  try {
    const content = await fs.readFile(getCachePath(), 'utf8');
    const saved = JSON.parse(content);

    if (saved.version === CACHE_VERSION && saved.entries) {
      for (const [key, value] of Object.entries(saved.entries)) {
        metadataCache.set(key, value);
      }
    }
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.warn('No se pudo leer la memoria de metadatos:', error.message);
    }
  }

  return metadataCache;
}

async function saveMetadataCache() {
  if (!cacheDirty || !metadataCache) return;

  cacheDirty = false;

  try {
    await fs.writeFile(
      getCachePath(),
      JSON.stringify({
        version: CACHE_VERSION,
        entries: Object.fromEntries(metadataCache)
      }),
      'utf8'
    );
  } catch (error) {
    console.warn('No se pudo guardar la memoria de metadatos:', error.message);
  }
}

function coverExtension(format) {
  const value = String(format || '').toLowerCase();

  if (value.includes('png')) return 'png';
  if (value.includes('webp')) return 'webp';
  if (value.includes('gif')) return 'gif';

  return 'jpg';
}

// Guarda la portada en disco (una sola vez por imagen distinta)
// y devuelve la ruta del archivo.
async function saveCoverFile(picture) {
  const data = Buffer.from(picture.data);

  const hash = crypto
    .createHash('sha1')
    .update(data)
    .digest('hex');

  const folder = getCoversFolder();
  const filePath = path.join(
    folder,
    `${hash}.${coverExtension(picture.format)}`
  );

  try {
    await fs.access(filePath);
  } catch {
    await fs.mkdir(folder, { recursive: true });
    await fs.writeFile(filePath, data);
  }

  return filePath;
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function buildSong(filePath, parseFile, cache) {
  let stats;

  try {
    stats = await fs.stat(filePath);
  } catch {
    return null;
  }

  const cached = cache.get(filePath);

  if (
    cached &&
    cached.mtimeMs === stats.mtimeMs &&
    cached.size === stats.size &&
    (!cached.coverFile || await fileExists(cached.coverFile))
  ) {
    return toSong(filePath, cached);
  }

  const entry = {
    mtimeMs: stats.mtimeMs,
    size: stats.size,
    title: path.basename(filePath, path.extname(filePath)),
    artist: 'Artista desconocido',
    album: 'Álbum desconocido',
    trackNumber: null,
    coverFile: null
  };

  if (parseFile) {
    try {
      const metadata = await parseFile(filePath);

      entry.title = metadata.common.title || entry.title;
      entry.artist = metadata.common.artist || entry.artist;
      entry.album = metadata.common.album || entry.album;
      entry.trackNumber = metadata.common.track?.no || null;

      const picture = metadata.common.picture?.[0];

      if (picture) {
        entry.coverFile = await saveCoverFile(picture);
      }
    } catch (error) {
      console.error('Error leyendo metadatos:', filePath, error.message);
    }
  }

  cache.set(filePath, entry);
  cacheDirty = true;

  return toSong(filePath, entry);
}

function toSong(filePath, entry) {
  const song = {
    id: filePath,
    title: entry.title,
    artist: entry.artist,
    album: entry.album,
    trackNumber: entry.trackNumber,
    url: pathToFileURL(filePath).href
  };

  if (entry.coverFile) {
    song.cover = pathToFileURL(entry.coverFile).href;
  }

  return song;
}

// Procesa varias canciones a la vez (sin saturar el disco)
async function buildSongs(files) {
  const cache = await loadMetadataCache();
  const parseFile = await getParseFile();

  const results = new Array(files.length).fill(null);
  let next = 0;

  async function worker() {
    while (next < files.length) {
      const index = next++;
      results[index] = await buildSong(files[index], parseFile, cache);
    }
  }

  const workers = Array.from(
    { length: Math.min(6, files.length) },
    () => worker()
  );

  await Promise.all(workers);
  await saveMetadataCache();

  return results.filter(Boolean);
}

// LEER BIBLIOTECA MUSICAL DE UNA CARPETA

ipcMain.handle('get-music-library', async (_event, folder) => {
  if (typeof folder !== 'string' || !folder.trim()) {
    return [];
  }

  const files = await findAudioFiles(folder);

  return buildSongs(files);
});

// AGREGAR CANCIONES SUELTAS (se recuerdan al volver a abrir la app)

ipcMain.handle('select-music-files', async () => {
  const result = await dialog.showOpenDialog({
    title: 'Selecciona tus canciones ♡',
    properties: ['openFile', 'multiSelections'],
    filters: [
      {
        name: 'Música',
        extensions: [...AUDIO_EXTENSIONS].map(ext => ext.slice(1))
      }
    ]
  });

  if (result.canceled || !result.filePaths.length) {
    return [];
  }

  const selected = result.filePaths.filter(isAudioFile);

  const settings = await readMusicSettings();
  let changed = false;

  for (const filePath of selected) {
    if (!settings.files.includes(filePath)) {
      settings.files.push(filePath);
      changed = true;
    }
  }

  if (changed) {
    await saveMusicSettings(settings);
  }

  return buildSongs(selected);
});

ipcMain.handle('get-saved-music-files', async () => {
  const settings = await readMusicSettings();

  return buildSongs(settings.files);
});

ipcMain.handle('get-saved-music-folders', async () => {
  const settings = await readMusicSettings();

  return settings.folders;
});

// QUITAR UNA CARPETA GUARDADA

ipcMain.handle('remove-music-folder', async (_event, folder) => {
  const settings = await readMusicSettings();

  if (typeof folder === 'string') {
    settings.folders = settings.folders.filter(item => item !== folder);
    await saveMusicSettings(settings);
  }

  return settings;
});

// GUARDAR LA TARJETA DEL WRAPPED COMO IMAGEN

ipcMain.handle('save-wrapped-image', async (event, rect) => {
  const win = BrowserWindow.fromWebContents(event.sender);

  if (!win || !rect) return false;

  const area = {
    x: Math.max(0, Math.round(Number(rect.x) || 0)),
    y: Math.max(0, Math.round(Number(rect.y) || 0)),
    width: Math.max(1, Math.round(Number(rect.width) || 1)),
    height: Math.max(1, Math.round(Number(rect.height) || 1))
  };

  const image = await win.webContents.capturePage(area);

  const result = await dialog.showSaveDialog(win, {
    title: 'Guardar tu Wrapped ♡',
    defaultPath: path.join(app.getPath('pictures'), 'meowsica-wrapped.png'),
    filters: [{ name: 'Imagen PNG', extensions: ['png'] }]
  });

  if (result.canceled || !result.filePath) return false;

  await fs.writeFile(result.filePath, image.toPNG());

  return true;
});

// CONTROLES DE LA VENTANA PERSONALIZADA

ipcMain.on('window-minimize', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win) win.minimize();
});

ipcMain.on('window-maximize', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);

  if (win) {
    if (win.isMaximized()) {
      win.unmaximize();
    } else {
      win.maximize();
    }
  }
});

ipcMain.on('window-close', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win) win.close();
});
ipcMain.on('discord-update-song', (_event, song) => {
  console.log('[Discord] Canción recibida:', song);
  updateDiscordPresence(song);
});