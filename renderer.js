/* ==========================================
   MEOWSICA - ICONOS DE CRISTAL (SVG)
   Todos con el mismo estilo: rellenos o líneas
   gruesas con degradado brillante de gel.
   Los degradados (#gel-blue, #gel-white, #gel-pink)
   están definidos en index.html.
   ========================================== */

const ICON_PATHS = {
  play: '<polygon class="f" points="7.5 4.8 19.5 12 7.5 19.2"/>',
  pause: '<rect class="f" x="6" y="5" width="4.2" height="14" rx="1.6"/><rect class="f" x="13.8" y="5" width="4.2" height="14" rx="1.6"/>',
  previous: '<rect class="f" x="5" y="5.5" width="2.8" height="13" rx="1.2"/><polygon class="f" points="19 5.8 9.5 12 19 18.2"/>',
  next: '<rect class="f" x="16.2" y="5.5" width="2.8" height="13" rx="1.2"/><polygon class="f" points="5 5.8 14.5 12 5 18.2"/>',
  shuffle: '<path class="l" d="m18 14 4 4-4 4"/><path class="l" d="m18 2 4 4-4 4"/><path class="l" d="M2 18h2.5a6 6 0 0 0 5-3l5-8a6 6 0 0 1 5-3H22"/><path class="l" d="M2 6h2.5a6 6 0 0 1 5 3l1 1.5"/><path class="l" d="m14 14 .5 1a6 6 0 0 0 5 3H22"/>',
  repeat: '<path class="l" d="m17 2 4 4-4 4"/><path class="l" d="M3 11v-1a4 4 0 0 1 4-4h14"/><path class="l" d="m7 22-4-4 4-4"/><path class="l" d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  'repeat-one': '<path class="l" d="m17 2 4 4-4 4"/><path class="l" d="M3 11v-1a4 4 0 0 1 4-4h14"/><path class="l" d="m7 22-4-4 4-4"/><path class="l" d="M21 13v1a4 4 0 0 1-4 4H3"/><path class="l" d="M11 10h1.2v4.5"/>',
  heart: '<path class="l" d="M12 20.5s-7.2-4.4-9.3-9.1C1.3 8 3.2 4.8 6.6 4.8c2 0 3.7 1 5.4 3 1.7-2 3.4-3 5.4-3 3.4 0 5.3 3.2 3.9 6.6-2.1 4.7-9.3 9.1-9.3 9.1z"/>',
  'heart-filled': '<path class="f" d="M12 20.5s-7.2-4.4-9.3-9.1C1.3 8 3.2 4.8 6.6 4.8c2 0 3.7 1 5.4 3 1.7-2 3.4-3 5.4-3 3.4 0 5.3 3.2 3.9 6.6-2.1 4.7-9.3 9.1-9.3 9.1z"/>',
  plus: '<path class="l b" d="M12 5v14M5 12h14"/>',
  check: '<path class="l b" d="m5 12.5 4.5 4.5L19 7.5"/>',
  close: '<path class="l b" d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  music: '<path class="l" d="M9 18V5.5l11-2.2V16"/><circle class="f" cx="6.5" cy="18" r="3"/><circle class="f" cx="17.5" cy="16" r="3"/>',
  volume: '<polygon class="f" points="4 9.5 8 9.5 13 5 13 19 8 14.5 4 14.5"/><path class="l" d="M16.5 9a4.5 4.5 0 0 1 0 6"/><path class="l" d="M19.2 6.3a8 8 0 0 1 0 11.4"/>',
  folder: '<path class="f" d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  trash: '<path class="l" d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5M10 11v5M14 11v5"/>',
  search: '<circle class="l" cx="10.5" cy="10.5" r="6"/><path class="l" d="m15 15 5.5 5.5"/>',
  pencil: '<path class="l" d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path class="l" d="m14.5 6.5 3 3"/>',
  back: '<path class="l" d="M19 12H5"/><path class="l" d="m11 6-6 6 6 6"/>',
  undo: '<path class="l" d="M4 7v5h5"/><path class="l" d="M4.5 12A8 8 0 1 1 7 17.5"/>',
  image: '<rect class="l" x="3.5" y="4.5" width="17" height="15" rx="3"/><circle class="f" cx="9" cy="10" r="1.8"/><path class="l" d="m4 17 5-5 4 4 2.5-2.5L20 16"/>',
  clock: '<circle class="l" cx="12" cy="12" r="8.5"/><path class="l" d="M12 7.5V12l3 2"/>',
  calendar: '<rect class="l" x="4" y="5.5" width="16" height="14.5" rx="3"/><path class="l" d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  star: '<polygon class="f" points="12 3.5 14.6 9 20.5 9.7 16.2 13.8 17.3 19.7 12 16.8 6.7 19.7 7.8 13.8 3.5 9.7 9.4 9"/>',
  sparkle: '<path class="f" d="M12 3c.8 4.6 2.4 7.2 9 9-6.6 1.8-8.2 4.4-9 9-.8-4.6-2.4-7.2-9-9 6.6-1.8 8.2-4.4 9-9z"/>',
  headphones: '<path class="l" d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect class="f" x="3.5" y="14" width="4.5" height="7" rx="2"/><rect class="f" x="16" y="14" width="4.5" height="7" rx="2"/>',
  disc: '<circle class="l" cx="12" cy="12" r="8.5"/><circle class="f" cx="12" cy="12" r="2.6"/>',
  sun: '<circle class="f" cx="12" cy="12" r="4.2"/><path class="l" d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
  moon: '<path class="f" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  flame: '<path class="f" d="M12 21c-3.8 0-6.5-2.6-6.5-6.2 0-2.5 1.5-4.2 3-5.8.5 1.5 1.2 2.2 2 2.6C10.2 8.5 11 5.5 14 3c.2 3 2.6 4.7 4 7 .7 1.2 1 2.5 1 3.8 0 4-2.800 7.200-7 7.200z"/>',
  crown: '<path class="f" d="M4 8l4.5 4L12 5l3.5 7L20 8l-1.5 10h-13z"/>',
  download: '<path class="l" d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  'win-min': '<path class="w" d="M6 12h12"/>',
  'win-max': '<rect class="w" x="6.5" y="6.5" width="11" height="11" rx="2"/>',
  'win-close': '<path class="w" d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'
};

function iconSVG(name, size = 20) {
  const paths = ICON_PATHS[name];

  if (!paths) return '';

  return `<svg class="gel-icon icon-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths}</svg>`;
}

// Reemplaza el contenido de un elemento por un icono
function setIcon(element, name, size = 20) {
  element.innerHTML = iconSVG(name, size);
}

// Icono + texto (el texto siempre se inserta como texto plano)
function setIconWithText(element, name, text, size = 18) {
  const iconBox = document.createElement('span');
  iconBox.className = 'btn-icon';
  iconBox.innerHTML = iconSVG(name, size);

  element.replaceChildren(iconBox, document.createTextNode(text));
}

// Iconos escritos directamente en index.html: <span data-icon="play" data-size="22">
function applyStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach(element => {
    setIcon(element, element.dataset.icon, Number(element.dataset.size) || 20);
  });
}


const audio = document.getElementById('audio');
const fileInput = document.getElementById('file-input');
const addButton = document.getElementById('add-button');
const playButton = document.getElementById('play');
const nextButton = document.getElementById('next');
const previousButton = document.getElementById('previous');
const shuffleButton = document.getElementById('shuffle');
const favoriteButton = document.getElementById('favorite');
const progress = document.getElementById('progress');
const volume = document.getElementById('volume');
const search = document.getElementById('search');
const titleElement = document.getElementById('song-title');
const artistElement = document.getElementById('song-artist');
const libraryContent = document.getElementById('library-content');

let songs = [];
let currentIndex = -1;
let activeTab = 'all';
let openedPlaylistId = null;
let openedAlbumKey = null;
let shuffleEnabled = false;
let repeatMode = 'off';
// off = sin repetición
// all = repetir cola
// one = repetir canción

let playbackQueue = [];
let shufflePlayedIds = new Set();
let playbackPosition = -1;
let playbackPlaylistId = null;
let playHistory = [];
const PLAYBACK_STATE_KEY = 'chrislody-playback-state';

function savePlaybackState() {
  const song = songs[currentIndex];
  if (!song) return;

  const state = {
    songId: song.id,
    currentTime: audio.currentTime,
    volume: audio.volume,
    savedAt: Date.now()
  };

  localStorage.setItem(
    PLAYBACK_STATE_KEY,
    JSON.stringify(state)
  );
}

function readPlaybackState() {
  try {
    return JSON.parse(
      localStorage.getItem(PLAYBACK_STATE_KEY) || 'null'
    );
  } catch (error) {
    console.error('Error recuperando reproducción:', error);
    return null;
  }
}
let lastPlaybackSave = 0;

function savePlaybackStateThrottled() {
  const now = Date.now();
  if (now - lastPlaybackSave < 5000) return;
  lastPlaybackSave = now;
  savePlaybackState();
}

let discordSyncTimer = null;

// Se espera un momento para juntar varios eventos seguidos
// (cambiar de canción, play, mover la barra...) en un solo envío.
function syncDiscordSong() {
  clearTimeout(discordSyncTimer);
  discordSyncTimer = setTimeout(sendDiscordSong, 600);
}

function sendDiscordSong() {
  const song = songs[currentIndex];

  if (!song) return;

  const data = {
    title: song.title,
    artist: song.artist,
    paused: audio.paused,
    currentTime: Number.isFinite(audio.currentTime) ? audio.currentTime : 0,
    duration: Number.isFinite(audio.duration) ? audio.duration : 0
  };

  if (window.chrislody?.updateDiscordSong) {
    window.chrislody.updateDiscordSong(data);
  } else {
    console.error('[Meowsica] Falta la conexión con preload.js');
  }
}

function readSavedArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch (error) {
    console.error('Error leyendo:', key, error);
    return [];
  }
}

let playlists = readSavedArray('chrislody-playlists');

const removedAlbumSongIds = new Set(
  readSavedArray('meowsica-removed-album-songs')
);

function saveRemovedAlbumSongs() {
  localStorage.setItem(
    'meowsica-removed-album-songs',
    JSON.stringify([...removedAlbumSongIds])
  );
}

async function restoreRemovedAlbumSongs() {
  if (!removedAlbumSongIds.size) {
    showPlaybackNotification('No hay canciones eliminadas para restaurar ♡');
    return;
  }

  const confirmed = window.confirm(
    '¿Quieres restaurar todos los álbumes que quitaste de Meowsica?\n\n' +
    'Se volverán a mostrar las canciones cuyos archivos sigan en las carpetas guardadas.'
  );

  if (!confirmed) return;

  removedAlbumSongIds.clear();
  saveRemovedAlbumSongs();

  await loadSavedMusic();

  openedAlbumKey = null;
  renderLibrary();

  showPlaybackNotification('¡Tus álbumes han sido restaurados! ♡');
}

const favorites = new Set(
  readSavedArray('chrislody-favorites')
);

function savePlaylists() {
  localStorage.setItem(
    'chrislody-playlists',
    JSON.stringify(playlists)
  );
}

function saveFavorites() {
  localStorage.setItem(
    'chrislody-favorites',
    JSON.stringify([...favorites])
  );
}

audio.volume = Number(volume.value) / 100;

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return `${minutes}:${String(remaining).padStart(2, '0')}`;
}

function cleanName(filename) {
  return filename.replace(/\.[^.]+$/, '');
}

function updateFavoriteButton() {
  const song = songs[currentIndex];
  const isFavorite = Boolean(song && favorites.has(song.id));

  setIcon(favoriteButton, isFavorite ? 'heart-filled' : 'heart', 22);
  favoriteButton.classList.toggle('heart-on', isFavorite);
}

function updateCover(song) {
  const cover = document.getElementById('album-cover');
  cover.replaceChildren();

  if (!song.cover) {
    setIcon(cover, 'music', 30);
    return;
  }

  const image = document.createElement('img');
  image.src = song.cover;
  image.alt = `Portada de ${song.album}`;
  image.style.width = '100%';
  image.style.height = '100%';
  image.style.objectFit = 'cover';
  image.style.borderRadius = '20px';

  cover.appendChild(image);
}

function setPlaybackQueue(songIds, playlistId = null) {
  playbackQueue = songIds.filter(id =>
    songs.some(song => song.id === id)
  );

  playbackPlaylistId = playlistId;
  shufflePlayedIds.clear();
  playHistory = [];
}

function loadSong(index, autoplay = true, keepQueue = false) {
  if (index < 0 || index >= songs.length) return;

  const song = songs[index];

  if (!keepQueue || !playbackQueue.includes(song.id)) {
    setPlaybackQueue(songs.map(item => item.id));
  }

  currentIndex = index;
  playbackPosition = playbackQueue.indexOf(song.id);

  audio.src = song.url;
  titleElement.textContent = song.title;
  artistElement.textContent = song.artist;

  progress.value = 0;
  document.getElementById('current-time').textContent = '0:00';
  document.getElementById('duration').textContent = '0:00';

  updateCover(song);
  updateFavoriteButton();
  renderLibrary({ keepScroll: true });
  syncDiscordSong();
  updateMediaSession(song);

  if (autoplay) {
    audio.play().catch(error => {
      console.error('No se pudo reproducir:', error);
    });
  }
}

function togglePlay() {
  if (!songs.length) {
    addMusicFiles();
    return;
  }

  if (currentIndex === -1) {
    loadSong(0);
    return;
  }

  if (audio.paused) {
    audio.play().catch(console.error);
  } else {
    audio.pause();
  }
}


// Elige la siguiente canción al azar sin repetir las ya reproducidas.
// Si wrap es true y ya sonaron todas, empieza una ronda nueva.
function pickShuffleNext(wrap) {
  const current = songs[currentIndex];

  if (current) shufflePlayedIds.add(current.id);

  let candidates = playbackQueue.filter(
    id => !shufflePlayedIds.has(id)
  );

  if (!candidates.length) {
    if (!wrap) return null;

    shufflePlayedIds.clear();
    if (current) shufflePlayedIds.add(current.id);

    candidates = playbackQueue.filter(
      id => !shufflePlayedIds.has(id)
    );

    if (!candidates.length) {
      return current ? current.id : null;
    }
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
}

function goToShuffleSong(songId) {
  const index = songs.findIndex(song => song.id === songId);
  if (index === -1) return;

  const current = songs[currentIndex];
  if (current && current.id !== songId) {
    playHistory.push(current.id);
    if (playHistory.length > 200) playHistory.shift();
  }

  loadSong(index, true, true);
}

function nextSong() {
  if (!playbackQueue.length) return;

  if (shuffleEnabled) {
    const songId = pickShuffleNext(true);
    if (songId) goToShuffleSong(songId);
    return;
  }

  const nextPosition =
    (playbackPosition + 1) % playbackQueue.length;

  const songId = playbackQueue[nextPosition];
  const index = songs.findIndex(song => song.id === songId);

  if (index !== -1) {
    loadSong(index, true, true);
  }
}

function previousSong() {
  if (!playbackQueue.length) return;

  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }

  // En aleatorio, "anterior" vuelve a la canción que sonó antes.
  if (shuffleEnabled && playHistory.length) {
    const previousId = playHistory.pop();
    const index = songs.findIndex(song => song.id === previousId);

    if (index !== -1) {
      loadSong(index, true, true);
      return;
    }
  }

  const previousPosition =
    (playbackPosition - 1 + playbackQueue.length) %
    playbackQueue.length;

  const songId = playbackQueue[previousPosition];
  const index = songs.findIndex(song => song.id === songId);

  if (index !== -1) {
    loadSong(index, true, true);
  }
}

function createSongRow(song, queueIds = null, playlistId = null) {
  const row = document.createElement('div');
  row.className = 'song-row';

  if (songs[currentIndex]?.id === song.id) {
    row.classList.add('selected');
  }

  const info = document.createElement('div');
  info.className = 'song-row-info';

  const name = document.createElement('strong');
  name.textContent = song.title;

  const artist = document.createElement('small');
  artist.textContent = song.artist;

  info.append(name, artist);

  const actions = document.createElement('div');
  actions.className = 'song-actions';

  const add = document.createElement('button');
  setIcon(add, 'plus', 18);
  add.title = 'Agregar a playlist';

  add.addEventListener('click', () => {
    showPlaylistSelector(song);
  });

  const play = document.createElement('button');
  setIcon(play, 'play', 18);
  play.title = 'Reproducir';

  play.addEventListener('click', () => {
    const index = songs.findIndex(item => item.id === song.id);

    if (index === -1) return;

    if (queueIds && queueIds.length) {
      setPlaybackQueue(queueIds, playlistId);
      loadSong(index, true, true);
    } else {
      loadSong(index);
    }
  });

  
actions.append(add, play);

// Mostrar botón para quitar canciones en Favoritos
if (activeTab === 'favorites' && favorites.has(song.id)) {
  const removeFavorite = document.createElement('button');

  removeFavorite.type = 'button';
  setIcon(removeFavorite, 'heart-filled', 18);
  removeFavorite.classList.add('heart-on');
  removeFavorite.title = 'Quitar de favoritos';

  removeFavorite.style.color = '#e879a8';
  removeFavorite.style.fontSize = '20px';
  removeFavorite.style.cursor = 'pointer';

  removeFavorite.addEventListener('click', event => {
    event.stopPropagation();

    favorites.delete(song.id);

saveFavorites();
updateFavoriteButton();
renderLibrary({ keepScroll: true });
  });

  actions.appendChild(removeFavorite);
}

row.append(info, actions);


  return row;
}

function createPlaylist() {
  if (document.getElementById('playlist-modal')) return;

  const overlay = document.createElement('div');
  overlay.id = 'playlist-modal';
  overlay.className = 'playlist-overlay';

  const modal = document.createElement('form');
  modal.className = 'playlist-modal';

  const heading = document.createElement('h3');
  heading.textContent = 'Nueva playlist ♡';

  const description = document.createElement('p');
  description.textContent =
    'Ponle un nombre bonito a tu nueva colección.';

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Nombre de la playlist...';
  input.maxLength = 60;
  input.required = true;

const coverInput = document.createElement('input');
coverInput.type = 'file';
coverInput.accept = 'image/png, image/jpeg, image/webp';
coverInput.style.display = 'none';

const coverButton = document.createElement('button');
coverButton.type = 'button';
setIconWithText(coverButton, 'image', 'Elegir portada ♡', 16);
coverButton.className = 'playlist-cover-button';

const coverPreview = document.createElement('img');
coverPreview.alt = 'Vista previa de la portada';
coverPreview.style.width = '110px';
coverPreview.style.height = '110px';
coverPreview.style.objectFit = 'cover';
coverPreview.style.borderRadius = '14px';
coverPreview.style.display = 'none';

let selectedCover = null;

coverButton.addEventListener('click', () => {
  coverInput.click();
});

coverInput.addEventListener('change', () => {
  const file = coverInput.files?.[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    selectedCover = reader.result;
    coverPreview.src = selectedCover;
    coverPreview.style.display = 'block';
  };

  reader.readAsDataURL(file);
});

  const actions = document.createElement('div');
  actions.className = 'playlist-modal-actions';

  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.textContent = 'Cancelar';

  const save = document.createElement('button');
  save.type = 'submit';
  save.textContent = 'Crear ♡';
  save.className = 'playlist-save';

  cancel.addEventListener('click', () => overlay.remove());

  overlay.addEventListener('click', event => {
    if (event.target === overlay) overlay.remove();
  });

  modal.addEventListener('submit', event => {
    event.preventDefault();

    const name = input.value.trim();
    if (!name) return;

    
playlists.push({
  id: crypto.randomUUID(),
  name,
  cover: selectedCover,
  songIds: []
});


    savePlaylists();
    overlay.remove();
    renderLibrary();
  });

  actions.append(cancel, save);
  modal.append(
  heading,
  description,
  input,
  coverButton,
  coverInput,
  coverPreview,
  actions
);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  input.focus();
}

function showPlaylistSelector(song) {
  if (document.getElementById('playlist-selector')) return;

  const overlay = document.createElement('div');
  overlay.id = 'playlist-selector';
  overlay.className = 'playlist-overlay';

  const modal = document.createElement('div');
  modal.className = 'playlist-modal';

  const heading = document.createElement('h3');
  heading.textContent = 'Agregar a playlist ♡';

  const description = document.createElement('p');
  description.textContent = song.title;

  modal.append(heading, description);

  if (!playlists.length) {
    const message = document.createElement('p');
    message.textContent = 'Primero crea una playlist ♡';
    modal.appendChild(message);
  }

  playlists.forEach(playlist => {
    const option = document.createElement('button');
    option.className = 'playlist-option';
    option.textContent = playlist.name;

    option.addEventListener('click', () => {
      if (!playlist.songIds.includes(song.id)) {
        playlist.songIds.push(song.id);
        savePlaylists();
      }

      overlay.remove();
      renderLibrary();
    });

    modal.appendChild(option);
  });

  const cancel = document.createElement('button');
  cancel.textContent = 'Cancelar';
  cancel.className = 'playlist-cancel';

  cancel.addEventListener('click', () => overlay.remove());

  modal.appendChild(cancel);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
}

function openPlaylist(playlistId) {
  const playlist = playlists.find(item => item.id === playlistId);
  if (!playlist) {
    openedPlaylistId = null;
    renderLibrary();
    return;
  }

  openedPlaylistId = playlistId;
  libraryContent.replaceChildren();

  const back = document.createElement('button');
  back.className = 'album-back';
  setIconWithText(back, 'back', 'Volver a playlists', 16);

  back.addEventListener('click', () => {
    openedPlaylistId = null;
    renderLibrary();
  });

  const heading = document.createElement('h3');
  heading.textContent = playlist.name;

  const playlistSongs = playlist.songIds
    .map(id => songs.find(song => song.id === id))
    .filter(Boolean);

  
const count = document.createElement('p');
count.className = 'playlist-count';
count.textContent = `${playlistSongs.length} canciones ♡`;

// Contenedor de la cabecera
const playlistHeader = document.createElement('div');
playlistHeader.className = 'playlist-detail-header';

playlistHeader.style.display = 'flex';
playlistHeader.style.alignItems = 'center';
playlistHeader.style.gap = '24px';
playlistHeader.style.margin = '24px 0';
playlistHeader.style.flexWrap = 'wrap';

// Portada de la playlist
const cover = document.createElement('div');
cover.className = 'playlist-detail-cover';

cover.style.width = '180px';
cover.style.height = '180px';
cover.style.borderRadius = '18px';
cover.style.overflow = 'hidden';
cover.style.flexShrink = '0';
cover.style.display = 'flex';
cover.style.alignItems = 'center';
cover.style.justifyContent = 'center';
cover.style.background = 'rgba(169, 231, 255, 0.25)';
cover.style.fontSize = '64px';

if (playlist.cover) {
  const image = document.createElement('img');
  image.src = playlist.cover;
  image.alt = `Portada de ${playlist.name}`;
  image.style.width = '100%';
  image.style.height = '100%';
  image.style.objectFit = 'cover';

  cover.appendChild(image);
} else {
  setIcon(cover, 'music', 30);
}

// Información de la playlist
const details = document.createElement('div');
details.className = 'playlist-detail-info';


const addSongsButton = document.createElement('button');
addSongsButton.type = 'button';
addSongsButton.className = 'playlist-add-songs';
setIconWithText(addSongsButton, 'plus', 'Añadir canciones ♡', 16);


addSongsButton.style.marginTop = '14px';
addSongsButton.style.padding = '12px 22px';
addSongsButton.style.borderRadius = '16px';

addSongsButton.style.border = '1px solid rgba(255, 255, 255, 0.9)';

addSongsButton.style.background =
  'linear-gradient(180deg, #f4fdff 0%, #b8e9fa 45%, #60b9e7 100%)';

addSongsButton.style.color = '#24658b';
addSongsButton.style.fontSize = '14px';
addSongsButton.style.fontWeight = '500';

addSongsButton.style.boxShadow =
  '0 5px 12px rgba(43, 132, 184, 0.22), inset 0 1px 0 rgba(255,255,255,0.8)';

addSongsButton.style.cursor = 'pointer';
addSongsButton.style.transition =
  'transform 0.2s ease, box-shadow 0.2s ease';

addSongsButton.addEventListener('mouseenter', () => {
  addSongsButton.style.transform = 'translateY(-2px)';
  addSongsButton.style.boxShadow =
    '0 7px 15px rgba(43, 132, 184, 0.3)';
});

addSongsButton.addEventListener('mouseleave', () => {
  addSongsButton.style.transform = 'translateY(0)';
  addSongsButton.style.boxShadow =
    '0 5px 12px rgba(43, 132, 184, 0.22), inset 0 1px 0 rgba(255,255,255,0.8)';
});



addSongsButton.addEventListener('click', () => {
  if (document.getElementById('playlist-song-picker')) return;

  const overlay = document.createElement('div');
  overlay.id = 'playlist-song-picker';
  overlay.className = 'playlist-overlay';

  const modal = document.createElement('div');
  modal.className = 'playlist-modal';

  const title = document.createElement('h3');
  title.textContent = 'Añadir canciones ♡';

  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.placeholder = 'Buscar canción o artista...';

  const results = document.createElement('div');
  results.className = 'playlist-search-results';
  results.style.maxHeight = '300px';
  results.style.overflowY = 'auto';
  results.style.marginTop = '14px';

  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.textContent = 'Cerrar ♡';

  closeButton.addEventListener('click', () => overlay.remove());

  overlay.addEventListener('click', event => {
    if (event.target === overlay) overlay.remove();
  });

  function renderResults() {
    results.replaceChildren();

    const query = searchInput.value.trim().toLowerCase();

    const matches = songs.filter(song =>
      `${song.title || ''} ${song.artist || ''}`
        .toLowerCase()
        .includes(query)
    );

    matches.forEach(song => {
      const row = document.createElement('div');
      row.className = 'song-row';

      const info = document.createElement('div');
      info.className = 'song-row-info';

      const name = document.createElement('strong');
      name.textContent = song.title || 'Sin título';

      const artist = document.createElement('small');
      artist.textContent = song.artist || 'Artista desconocido';

      info.append(name, artist);

      const addButton = document.createElement('button');
      addButton.type = 'button';

      
const alreadyAdded = playlist.songIds.includes(song.id);

setIcon(addButton, alreadyAdded ? 'check' : 'plus', 16);
addButton.disabled = alreadyAdded;
addButton.title = alreadyAdded
  ? 'Ya está en la playlist'
  : 'Añadir a la playlist';

// Estilo del botón
addButton.style.width = '34px';
addButton.style.height = '34px';
addButton.style.minWidth = '34px';
addButton.style.borderRadius = '50%';
addButton.style.border = '1px solid rgba(169, 231, 255, 0.5)';
addButton.style.background = alreadyAdded
  ? 'rgba(169, 231, 255, 0.12)'
  : 'rgba(169, 231, 255, 0.25)';
addButton.style.color = 'inherit';
addButton.style.fontSize = '20px';
addButton.style.cursor = alreadyAdded ? 'default' : 'pointer';
addButton.style.display = 'flex';
addButton.style.alignItems = 'center';
addButton.style.justifyContent = 'center';
addButton.style.flexShrink = '0';

addButton.addEventListener('click', () => {
  if (playlist.songIds.includes(song.id)) return;

  playlist.songIds.push(song.id);
  savePlaylists();

  // Actualizar las canciones visibles detrás del buscador
  openPlaylist(playlist.id);

  // Cambiar el botón a ✓
  setIcon(addButton, 'check', 16);
  addButton.disabled = true;
  addButton.style.cursor = 'default';
  addButton.style.background = 'rgba(169, 231, 255, 0.12)';
});


      row.append(info, addButton);
      results.appendChild(row);
    });
  }

  searchInput.addEventListener('input', renderResults);

  modal.append(title, searchInput, results, closeButton);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  renderResults();
  searchInput.focus();
});

const playPlaylistButton = document.createElement('button');
playPlaylistButton.type = 'button';
setIconWithText(playPlaylistButton, 'play', 'Reproducir ♡', 16);
playPlaylistButton.className = 'playlist-play-button';

playPlaylistButton.style.marginTop = '14px';
playPlaylistButton.style.marginRight = '10px';
playPlaylistButton.style.padding = '12px 22px';
playPlaylistButton.style.borderRadius = '16px';
playPlaylistButton.style.border = '1px solid rgba(255,255,255,0.9)';
playPlaylistButton.style.background =
  'linear-gradient(180deg, #f4fdff 0%, #b8e9fa 45%, #60b9e7 100%)';
playPlaylistButton.style.color = '#24658b';
playPlaylistButton.style.fontSize = '14px';
playPlaylistButton.style.fontWeight = '500';
playPlaylistButton.style.cursor = 'pointer';
playPlaylistButton.style.boxShadow =
  '0 5px 12px rgba(43,132,184,0.22)';

playPlaylistButton.disabled = playlistSongs.length === 0;

playPlaylistButton.addEventListener('click', () => {
  const songIds = playlistSongs.map(song => song.id);
  if (!songIds.length) return;

  setPlaybackQueue(songIds, playlist.id);

  const firstIndex = songs.findIndex(
    song => song.id === songIds[0]
  );

  if (firstIndex === -1) return;

  loadSong(firstIndex, true, true);
});
  
details.append(heading, count, playPlaylistButton, addSongsButton);
playlistHeader.append(cover, details);


libraryContent.append(back, playlistHeader);


  if (!playlistSongs.length) {
    const message = document.createElement('p');
    message.textContent =
      'Esta playlist todavía no tiene canciones disponibles ♡';
    libraryContent.appendChild(message);
    return;
  }

  const queueIds = playlistSongs.map(song => song.id);

  
playlistSongs.forEach(song => {
  const row = createSongRow(song, queueIds, playlist.id);

  // Botón para quitar la canción de esta playlist
  const removeButton = document.createElement('button');
  setIcon(removeButton, 'close', 14);
  removeButton.title = 'Quitar de esta playlist';
  removeButton.className = 'remove-from-playlist';

  removeButton.addEventListener('click', () => {
    const confirmed = window.confirm(
      `¿Quieres quitar "${song.title}" de "${playlist.name}"?`
    );

    if (!confirmed) return;

    playlist.songIds = playlist.songIds.filter(
      id => id !== song.id
    );

    savePlaylists();

    // Actualizar la cola si esta playlist está sonando
    if (playbackPlaylistId === playlist.id) {
      playbackQueue = playlist.songIds.filter(id =>
        songs.some(item => item.id === id)
      );

      playbackPosition = playbackQueue.indexOf(
        songs[currentIndex]?.id
      );
    }

    openPlaylist(playlist.id);
  });

  const actions = row.querySelector('.song-actions');

  if (actions) {
    actions.appendChild(removeButton);
  }

  libraryContent.appendChild(row);
});

}

function getAlbums() {
  const albums = new Map();

  songs.forEach(song => {
    const key = `${song.artist}::${song.album}`;

    if (!albums.has(key)) {
      albums.set(key, {
        key,
        name: song.album,
        artist: song.artist,
        cover: song.cover || null,
        songs: []
      });
    }

    const album = albums.get(key);
    album.songs.push(song);

    if (!album.cover && song.cover) {
      album.cover = song.cover;
    }
  });

  // Ordenar las canciones por su número de pista
  albums.forEach(album => {
    album.songs.sort((a, b) => {
      const trackA = Number(a.trackNumber) || Infinity;
      const trackB = Number(b.trackNumber) || Infinity;

      return trackA - trackB;
    });
  });

  return albums;
}

function openAlbum(albumKey) {
  const album = getAlbums().get(albumKey);

  if (!album) {
    openedAlbumKey = null;
    renderLibrary();
    return;
  }

  openedAlbumKey = albumKey;
  libraryContent.replaceChildren();

  const back = document.createElement('button');
  back.className = 'album-back';
  setIconWithText(back, 'back', 'Volver a álbumes', 16);

  back.addEventListener('click', () => {
    openedAlbumKey = null;
    renderLibrary();
  });

  
const heading = document.createElement('h3');
heading.textContent = album.name;

// Crear la cola de reproducción del álbum
const queueIds = album.songs.map(song => song.id);

// Botón para reproducir el álbum completo
const playAlbumButton = document.createElement('button');

playAlbumButton.type = 'button';
playAlbumButton.className = 'album-play-button';
setIconWithText(playAlbumButton, 'play', 'Reproducir álbum', 16);

playAlbumButton.addEventListener('click', () => {
  if (!queueIds.length) return;

  // Reproducir las canciones de este álbum
  setPlaybackQueue(queueIds);

  // Buscar la primera canción
  const firstSongIndex = songs.findIndex(
    song => song.id === queueIds[0]
  );

  if (firstSongIndex === -1) return;

  // Comenzar desde la primera canción
  loadSong(firstSongIndex, true, true);
});

const removeAlbumButton = document.createElement('button');

removeAlbumButton.type = 'button';
removeAlbumButton.className = 'album-remove-button';
setIconWithText(removeAlbumButton, 'trash', 'Quitar álbum', 16);

removeAlbumButton.addEventListener('click', () => {
  const confirmed = window.confirm(
    `¿Quieres quitar "${album.name}" de Meowsica?\n\n` +
    'Las canciones desaparecerán de la biblioteca, ' +
    'pero los archivos MP3 originales no se borrarán.'
  );

  if (!confirmed) return;

  const albumSongIds = new Set(
    album.songs.map(song => song.id)
  );

  // Recordar las canciones eliminadas
  albumSongIds.forEach(id => {
    removedAlbumSongIds.add(id);
  });

  saveRemovedAlbumSongs();

  
// Recordar qué canción estaba sonando antes de eliminar
const currentSongId = songs[currentIndex]?.id ?? null;

// Quitar las canciones del álbum de la biblioteca
songs = songs.filter(song => !albumSongIds.has(song.id));

// Actualizar la cola de reproducción
playbackQueue = playbackQueue.filter(
  id => !albumSongIds.has(id)
);

// Comprobar si la canción actual fue eliminada
const currentSongWasRemoved =
  currentSongId && albumSongIds.has(currentSongId);


if (currentSongWasRemoved) {
  // Detener la reproducción
  audio.pause();
  audio.removeAttribute('src');
  audio.load();

  currentIndex = -1;
  playbackPosition = -1;

  // Limpiar la información de la canción
  titleElement.textContent = 'Ninguna canción';
  artistElement.textContent = 'Selecciona una canción ♡';

  progress.value = 0;
  document.getElementById('current-time').textContent = '0:00';
  document.getElementById('duration').textContent = '0:00';

  updateFavoriteButton();
  syncDiscordSong();
} else {
  // Recuperar la posición correcta de la canción actual
  currentIndex = currentSongId
    ? songs.findIndex(song => song.id === currentSongId)
    : -1;

  playbackPosition = currentSongId
    ? playbackQueue.indexOf(currentSongId)
    : -1;
}

// Si la cola quedó vacía, desvincularla de la playlist
if (!playbackQueue.length) {
  playbackPlaylistId = null;
}

  openedAlbumKey = null;
  renderLibrary();
});

// Mostrar los elementos del álbum
libraryContent.append(
  back,
  heading,
  playAlbumButton,
  removeAlbumButton
);


  album.songs.forEach(song => {
    libraryContent.appendChild(
      createSongRow(song, queueIds)
    );
  });
}

function renderLibrary(options) {
  // search.addEventListener('input', renderLibrary) pasa un Event,
  // por eso solo se conserva el scroll si se pide de forma explícita.
  const keepScroll = options && options.keepScroll === true;
  const page = document.scrollingElement;

  const pageTop = keepScroll && page ? page.scrollTop : 0;
  const contentTop = keepScroll ? libraryContent.scrollTop : 0;

  renderLibraryContent();

  if (keepScroll) {
    if (page) page.scrollTop = pageTop;
    libraryContent.scrollTop = contentTop;
  }
}

function renderLibraryContent() {
  libraryContent.replaceChildren();
   libraryContent.classList.remove('stats-content');
   libraryContent.classList.remove('home-content');

  if (activeTab === 'playlists' && openedPlaylistId) {
    openPlaylist(openedPlaylistId);
    return;
  }

  if (activeTab === 'albums' && openedAlbumKey) {
    openAlbum(openedAlbumKey);
    return;
  }
  
if (activeTab === 'albums' && removedAlbumSongIds.size > 0) {
  const restoreButton = document.createElement('button');

  restoreButton.type = 'button';
  restoreButton.className = 'album-restore-button';
  setIconWithText(restoreButton, 'undo', 'Restaurar álbumes', 16);

  restoreButton.addEventListener('click', restoreRemovedAlbumSongs);

  libraryContent.appendChild(restoreButton);
}

if (activeTab === 'stats') {
  renderMusicStatistics();
  return;
}
if (activeTab === 'all') {
  renderHome();
  return;
}
  const query = search.value.trim().toLowerCase();

  if (activeTab === 'playlists') {
    const createButton = document.createElement('button');
    createButton.className = 'create-playlist';
    setIconWithText(createButton, 'plus', 'Crear playlist ♡', 16);
    createButton.addEventListener('click', createPlaylist);

    libraryContent.appendChild(createButton);

    playlists
      .filter(playlist =>
        playlist.name.toLowerCase().includes(query)
      )
      .forEach(playlist => {
        const row = document.createElement('div');
        row.className = 'song-row';
        row.style.cursor = 'pointer';
        row.title = 'Abrir playlist';

        const info = document.createElement('div');
        info.className = 'song-row-info';

        const name = document.createElement('strong');
        name.textContent = playlist.name;

        const count = document.createElement('small');
        count.textContent =
          `${playlist.songIds.length} canciones`;

        info.append(name, count);
        
const playlistCover = document.createElement('div');
playlistCover.className = 'playlist-list-cover';

if (playlist.cover) {
  const image = document.createElement('img');
  image.src = playlist.cover;
  image.alt = `Portada de ${playlist.name}`;

  image.style.width = '100%';
  image.style.height = '100%';
  image.style.objectFit = 'cover';

  playlistCover.appendChild(image);
} else {
  setIcon(playlistCover, 'music', 30);
}

playlistCover.style.width = '55px';
playlistCover.style.height = '55px';
playlistCover.style.borderRadius = '12px';
playlistCover.style.overflow = 'hidden';
playlistCover.style.flexShrink = '0';
playlistCover.style.display = 'flex';
playlistCover.style.alignItems = 'center';
playlistCover.style.justifyContent = 'center';
playlistCover.style.background = 'rgba(169, 231, 255, 0.25)';
playlistCover.style.fontSize = '24px';

row.appendChild(playlistCover);

        row.appendChild(info);
        
const playlistActions = document.createElement('div');
playlistActions.className = 'song-actions';

const renameButton = document.createElement('button');
setIcon(renameButton, 'pencil', 16);
renameButton.title = 'Renombrar playlist';

renameButton.addEventListener('click', event => {
  event.stopPropagation();
  renamePlaylist(playlist.id);
});

const deleteButton = document.createElement('button');
setIcon(deleteButton, 'close', 14);
deleteButton.title = 'Eliminar playlist';

deleteButton.addEventListener('click', event => {
  event.stopPropagation();
  deletePlaylist(playlist.id);
});

playlistActions.append(renameButton, deleteButton);
row.appendChild(playlistActions);


        row.addEventListener('click', () => {
          openPlaylist(playlist.id);
        });

        libraryContent.appendChild(row);
      });

    return;
  }

  if (activeTab === 'albums') {
    const grid = document.createElement('div');
    grid.className = 'albums-grid';

    getAlbums().forEach(album => {
      if (
        !`${album.name} ${album.artist}`
          .toLowerCase()
          .includes(query)
      ) {
        return;
      }

      const card = document.createElement('button');
      card.className = 'album-card';

      const cover = document.createElement('div');
      cover.className = 'album-card-cover';

      if (album.cover) {
        const image = document.createElement('img');
        image.src = album.cover;
        image.alt = `Portada de ${album.name}`;
        cover.appendChild(image);
      } else {
        setIcon(cover, 'music', 30);
      }

      const name = document.createElement('strong');
      name.textContent = album.name;

      const artist = document.createElement('small');
      artist.textContent = album.artist;

      card.append(cover, name, artist);

      card.addEventListener('click', () => {
        openAlbum(album.key);
      });

      grid.appendChild(card);
    });

    
if (grid.children.length) {
  libraryContent.appendChild(grid);
} else {
  const emptyMessage = document.createElement('p');
  emptyMessage.textContent =
    'Todavía no hay álbumes para mostrar ♡';

  libraryContent.appendChild(emptyMessage);
}


    return;
  }

if (activeTab === 'favorites') {
  const playFavoritesButton = document.createElement('button');

  playFavoritesButton.type = 'button';
  setIconWithText(playFavoritesButton, 'play', 'Reproducir favoritos ♡', 16);
  playFavoritesButton.className = 'favorites-play-button';

  // Diseño celeste de Meowsica
  playFavoritesButton.style.marginBottom = '20px';
  playFavoritesButton.style.padding = '12px 22px';
  playFavoritesButton.style.borderRadius = '16px';
  playFavoritesButton.style.border =
    '1px solid rgba(255,255,255,0.9)';
  playFavoritesButton.style.background =
    'linear-gradient(180deg, #f4fdff 0%, #b8e9fa 45%, #60b9e7 100%)';
  playFavoritesButton.style.color = '#24658b';
  playFavoritesButton.style.fontSize = '14px';
  playFavoritesButton.style.cursor = 'pointer';
  playFavoritesButton.style.boxShadow =
    '0 5px 12px rgba(43,132,184,0.22)';

  const favoriteSongs = songs.filter(song =>
    favorites.has(song.id)
  );

  playFavoritesButton.disabled = favoriteSongs.length === 0;

  playFavoritesButton.addEventListener('click', () => {
    const favoriteIds = songs
      .filter(song => favorites.has(song.id))
      .map(song => song.id);

    if (!favoriteIds.length) return;

    setPlaybackQueue(favoriteIds);

    const firstIndex = songs.findIndex(
      song => song.id === favoriteIds[0]
    );

    if (firstIndex === -1) return;

    loadSong(firstIndex, true, true);
  });

  libraryContent.appendChild(playFavoritesButton);
}

  const visibleSongs = songs.filter(song => {
    const matchesSearch =
      `${song.title} ${song.artist} ${song.album}`
        .toLowerCase()
        .includes(query);

    const matchesFavorites =
      activeTab !== 'favorites' || favorites.has(song.id);

    return matchesSearch && matchesFavorites;
  });

  if (!visibleSongs.length) {
    libraryContent.textContent = songs.length
      ? 'No encontramos canciones en esta sección ♡'
      : 'Presiona + para agregar tus primeras canciones ♡';
    return;
  }

  visibleSongs.forEach(song => {
    libraryContent.appendChild(createSongRow(song));
  });
}

function importSongs(importedSongs) {
  
const existingSongs = new Map(
  songs.map(song => [song.id, song])
);


importedSongs.forEach(song => {
  // No volver a importar canciones de álbumes eliminados
  if (removedAlbumSongIds.has(song.id)) {
    return;
  }

  const existing = existingSongs.get(song.id);


  if (existing) {
    // Actualizar los metadatos de canciones existentes
    Object.assign(existing, song);
  } else {
    // Agregar canciones nuevas
    songs.push(song);
    existingSongs.set(song.id, song);
  }
});

if (currentIndex === -1 && songs.length) {
  const savedState = readPlaybackState();

  const savedSongExists = savedState &&
    songs.some(song => song.id === savedState.songId);

  if (!savedSongExists) {
    loadSong(0, false);
  } else {
    renderLibrary();
  }
} else {
  renderLibrary();
}
}


fileInput.addEventListener('change', event => {
  const files = Array.from(event.target.files);
  const importedSongs = [];

  files.forEach(file => {
    if (
      !file.type.startsWith('audio/') &&
      !file.name.toLowerCase().endsWith('.mp3')
    ) {
      return;
    }

    importedSongs.push({
      id: crypto.randomUUID(),
      title: cleanName(file.name),
      artist: 'Artista desconocido',
      album: 'Álbum desconocido',
      cover: null,
      url: URL.createObjectURL(file)
    });
  });

  importSongs(importedSongs);
  fileInput.value = '';
});

playButton.addEventListener('click', togglePlay);
nextButton.addEventListener('click', nextSong);
previousButton.addEventListener('click', previousSong);

shuffleButton.addEventListener('click', () => {
  shuffleEnabled = !shuffleEnabled;
  shuffleButton.classList.toggle('enabled', shuffleEnabled);
});

favoriteButton.addEventListener('click', () => {
  const song = songs[currentIndex];
  if (!song) return;

  if (favorites.has(song.id)) {
    favorites.delete(song.id);
  } else {
    favorites.add(song.id);
  }

  saveFavorites();
  updateFavoriteButton();
  renderLibrary({ keepScroll: true });
});

audio.addEventListener('play', () => {
  setIcon(playButton, 'pause', 26);
  syncDiscordSong();
});

audio.addEventListener('pause', () => {
  setIcon(playButton, 'play', 26);
  syncDiscordSong();
});


audio.addEventListener('ended', () => {
  if (!playbackQueue.length) return;

  if (repeatMode === 'one') {
    audio.currentTime = 0;
    audio.play().catch(console.error);
    return;
  }

  if (shuffleEnabled) {
    const songId = pickShuffleNext(repeatMode === 'all');

    if (!songId) {
      shufflePlayedIds.clear();
      audio.currentTime = 0;
      return;
    }

    goToShuffleSong(songId);
    return;
  }

  const isLastSong =
    playbackPosition >= playbackQueue.length - 1;

  if (repeatMode === 'off' && isLastSong) {
    audio.currentTime = 0;
    return;
  }

  nextSong();
});



audio.addEventListener('loadedmetadata', () => {
  document.getElementById('duration').textContent =
    formatTime(audio.duration);

  syncDiscordSong();
});

audio.addEventListener('seeked', syncDiscordSong);

audio.addEventListener('error', () => {
  const song = songs[currentIndex];

  if (!song || !audio.getAttribute('src')) return;

  setIcon(playButton, 'play', 26);
  showPlaybackNotification(
    `No se pudo reproducir "${song.title}". ¿Cambió de lugar el archivo? ♡`
  );
});

audio.addEventListener('timeupdate', () => {
  savePlaybackStateThrottled();
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
    return;
  }

  progress.value =
    (audio.currentTime / audio.duration) * 100;

  document.getElementById('current-time').textContent =
    formatTime(audio.currentTime);
});

progress.addEventListener('input', () => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    audio.currentTime =
      (Number(progress.value) / 100) * audio.duration;
  }
});

volume.addEventListener('input', () => {
  audio.volume = Number(volume.value) / 100;
  savePlaybackState();
});

search.addEventListener('input', renderLibrary);

document.querySelectorAll('[data-tab]').forEach(button => {
  button.addEventListener('click', () => {
    activeTab = button.dataset.tab;
    openedPlaylistId = null;
    openedAlbumKey = null;

    document.querySelectorAll('[data-tab]').forEach(tab => {
      tab.classList.toggle('active', tab === button);
    });

    renderLibrary();
  });
});

async function selectMusicFolder() {
  try {
    const folder = await window.chrislody.selectMusicFolder();
    if (!folder) return;

    showPlaybackNotification('Leyendo tu música… ♡');

    const importedSongs =
      await window.chrislody.getMusicLibrary(folder);

    importSongs(importedSongs);

    showPlaybackNotification(
      `¡Encontramos ${importedSongs.length} canciones! ♡`
    );
  } catch (error) {
    console.error('Error seleccionando carpeta:', error);
    showPlaybackNotification('No se pudo importar la carpeta');
  }
}

// Agregar canciones sueltas. Se guardan en la configuración,
// así que siguen ahí cuando vuelves a abrir la app.
async function addMusicFiles() {
  try {
    const importedSongs = await window.chrislody.selectMusicFiles();

    if (!importedSongs || !importedSongs.length) return;

    importSongs(importedSongs);

    showPlaybackNotification(
      `Se agregaron ${importedSongs.length} canciones ♡`
    );
  } catch (error) {
    console.error('Error agregando canciones:', error);
    showPlaybackNotification('No se pudieron agregar las canciones');
  }
}

// Quita de la biblioteca las canciones de una carpeta eliminada,
// salvo las que sigan cubiertas por otra carpeta o archivo guardado.
function removeSongsOfFolder(removedFolder, remaining) {
  const sepOf = folder => (folder.includes('\\') ? '\\' : '/');
  const prefix = removedFolder + sepOf(removedFolder);

  const keepFolders = remaining.folders.map(
    folder => folder + sepOf(folder)
  );
  const keepFiles = new Set(remaining.files);

  const currentId = songs[currentIndex]?.id || null;

  songs = songs.filter(song => {
    if (!song.id.startsWith(prefix)) return true;
    if (keepFiles.has(song.id)) return true;

    return keepFolders.some(folder => song.id.startsWith(folder));
  });

  const ids = new Set(songs.map(song => song.id));
  playbackQueue = playbackQueue.filter(id => ids.has(id));
  playHistory = playHistory.filter(id => ids.has(id));

  currentIndex = currentId
    ? songs.findIndex(song => song.id === currentId)
    : -1;

  if (currentId && currentIndex === -1) {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();

    titleElement.textContent = 'Ninguna canción seleccionada';
    artistElement.textContent = 'Agrega música para comenzar ♡';
    setIcon(document.getElementById('album-cover'), 'music', 30);
    document.getElementById('current-time').textContent = '0:00';
    document.getElementById('duration').textContent = '0:00';
    progress.value = 0;

    playbackPosition = -1;
    updateFavoriteButton();
  } else if (currentIndex !== -1) {
    playbackPosition = playbackQueue.indexOf(songs[currentIndex].id);
  }

  openedAlbumKey = null;
  renderLibrary();
}

// Ventana para ver y quitar las carpetas guardadas
async function showFolderManager() {
  if (document.getElementById('folder-manager-dialog')) return;

  let folders = [];

  try {
    folders = await window.chrislody.getSavedMusicFolders();
  } catch (error) {
    console.error('No se pudieron leer las carpetas:', error);
  }

  const overlay = document.createElement('div');
  overlay.id = 'folder-manager-dialog';
  overlay.className = 'playlist-overlay';

  const modal = document.createElement('div');
  modal.className = 'playlist-modal folder-manager';

  const heading = document.createElement('h3');
  heading.textContent = 'Carpetas de música';

  const message = document.createElement('p');
  message.textContent = folders.length
    ? 'Quitar una carpeta no borra tus archivos, solo deja de mostrarla en Meowsica.'
    : 'Todavía no has agregado carpetas ♡';

  const list = document.createElement('div');
  list.className = 'folder-manager-list';

  folders.forEach(folder => {
    const row = document.createElement('div');
    row.className = 'folder-manager-row';

    const name = document.createElement('span');
    name.className = 'folder-manager-path';
    name.textContent = folder;
    name.title = folder;

    const remove = document.createElement('button');
    remove.type = 'button';
    setIconWithText(remove, 'close', 'Quitar', 14);

    remove.addEventListener('click', async () => {
      const confirmed = window.confirm(
        `¿Quitar esta carpeta de Meowsica?\n\n${folder}\n\nTus archivos no se borran.`
      );

      if (!confirmed) return;

      try {
        const remaining =
          await window.chrislody.removeMusicFolder(folder);

        removeSongsOfFolder(folder, remaining);
        row.remove();

        showPlaybackNotification('Carpeta quitada ♡');
      } catch (error) {
        console.error('No se pudo quitar la carpeta:', error);
        showPlaybackNotification('No se pudo quitar la carpeta');
      }
    });

    row.append(name, remove);
    list.appendChild(row);
  });

  const actions = document.createElement('div');
  actions.className = 'playlist-modal-actions';

  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = 'Cerrar';
  close.addEventListener('click', () => overlay.remove());

  actions.appendChild(close);

  overlay.addEventListener('click', event => {
    if (event.target === overlay) overlay.remove();
  });

  modal.append(heading, message, list, actions);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
}

async function loadSavedMusic() {
  try {
    const folders =
      await window.chrislody.getSavedMusicFolders();

    for (const folder of folders) {
      try {
        const importedSongs =
          await window.chrislody.getMusicLibrary(folder);

        importSongs(importedSongs);
      } catch (error) {
        console.error('No se pudo cargar la carpeta:', folder, error);
      }
    }

    try {
      const savedFiles = await window.chrislody.getSavedMusicFiles();

      if (savedFiles && savedFiles.length) {
        importSongs(savedFiles);
      }
    } catch (error) {
      console.error('No se pudieron cargar las canciones sueltas:', error);
    }

    console.log('Biblioteca restaurada:', songs.length, 'canciones');
    renderLibrary();
    const savedState = readPlaybackState();

if (savedState && songs.length) {
  const index = songs.findIndex(
    song => song.id === savedState.songId
  );

  if (index !== -1) {
    loadSong(index, false);

    if (Number.isFinite(savedState.volume)) {
      audio.volume = Math.max(0, Math.min(1, savedState.volume));
      volume.value = Math.round(audio.volume * 100);
    }

    audio.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(savedState.currentTime)) {
        audio.currentTime = Math.max(
          0,
          Math.min(savedState.currentTime, audio.duration || 0)
        );
      }
    }, { once: true });
  }
}
  } catch (error) {
    console.error('Error restaurando biblioteca:', error);
  }
}

renderLibrary();
loadSavedMusic();

function showPlaylistDialog({ title, description, initialValue = '', confirmText, danger = false, onConfirm }) {
  if (document.getElementById('playlist-action-dialog')) return;

  const overlay = document.createElement('div');
  overlay.id = 'playlist-action-dialog';
  overlay.className = 'playlist-overlay';

  const modal = document.createElement('form');
  modal.className = 'playlist-modal';

  const heading = document.createElement('h3');
  heading.textContent = title;

  const message = document.createElement('p');
  message.textContent = description;

  const input = document.createElement('input');
  input.type = 'text';
  input.value = initialValue;
  input.maxLength = 60;
  input.required = true;
  
const coverInput = document.createElement('input');
coverInput.type = 'file';
coverInput.accept = 'image/png, image/jpeg, image/webp';
coverInput.style.display = 'none';

const coverButton = document.createElement('button');
coverButton.type = 'button';
setIconWithText(coverButton, 'image', 'Cambiar portada ♡', 16);
coverButton.className = 'playlist-cover-button';

const coverPreview = document.createElement('img');
coverPreview.alt = 'Nueva portada de la playlist';
coverPreview.style.width = '110px';
coverPreview.style.height = '110px';
coverPreview.style.objectFit = 'cover';
coverPreview.style.borderRadius = '14px';
coverPreview.style.display = 'none';

let selectedCover = null;

coverButton.addEventListener('click', () => {
  coverInput.click();
});

coverInput.addEventListener('change', () => {
  const file = coverInput.files?.[0];
  if (!file) return;

  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    alert('Selecciona una imagen JPG, PNG o WebP.');
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    selectedCover = reader.result;
    coverPreview.src = selectedCover;
    coverPreview.style.display = 'block';
  };

  reader.readAsDataURL(file);
});


  const actions = document.createElement('div');
  actions.className = 'playlist-modal-actions';

  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.textContent = 'Cancelar';

  const confirm = document.createElement('button');
  confirm.type = 'submit';
  confirm.textContent = confirmText;
  confirm.className = 'playlist-save';

  if (danger) {
    input.remove();
    confirm.style.background = '#e9a2b3';
  } else {
    
modal.append(
  heading,
  message,
  input,
  coverButton,
  coverInput,
  coverPreview
);

  }

  if (danger) {
    modal.append(heading, message);
  }

  cancel.addEventListener('click', () => overlay.remove());

  overlay.addEventListener('click', event => {
    if (event.target === overlay) overlay.remove();
  });

  modal.addEventListener('submit', event => {
    event.preventDefault();

    const value = danger ? '' : input.value.trim();
    if (!danger && !value) return;

    onConfirm(value, selectedCover);
    overlay.remove();
  });

  actions.append(cancel, confirm);
  modal.appendChild(actions);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  if (!danger) input.focus();
}

function renamePlaylist(playlistId) {
  const playlist = playlists.find(item => item.id === playlistId);
  if (!playlist) return;

  showPlaylistDialog({
    title: 'Editar playlist ♡',
  description: 'Personaliza tu playlist cambiando su nombre y portada.',
    initialValue: playlist.name,
    confirmText: 'Guardar ♡',
    onConfirm: (name, selectedCover) => {
  playlist.name = name;

  if (selectedCover) {
    playlist.cover = selectedCover;
  }

  savePlaylists();
  renderLibrary();
}
  });
}

function deletePlaylist(playlistId) {
  const playlist = playlists.find(item => item.id === playlistId);
  if (!playlist) return;

  showPlaylistDialog({
    title: 'Eliminar playlist',
    description: `¿Eliminar "${playlist.name}"? Las canciones seguirán en tu biblioteca.`,
    confirmText: 'Sí, eliminar',
    danger: true,
    onConfirm: () => {
      playlists = playlists.filter(item => item.id !== playlistId);
      savePlaylists();

      if (openedPlaylistId === playlistId) {
        openedPlaylistId = null;
      }

      if (playbackPlaylistId === playlistId) {
        playbackPlaylistId = null;
      }

      renderLibrary();
    }
  });
}

const repeatButton = document.createElement('button');

repeatButton.id = 'repeat-button';
setIcon(repeatButton, 'repeat', 22);
repeatButton.title = 'Sin repetición';
repeatButton.setAttribute('aria-label', 'Modo de repetición');

// Colocar el botón junto al modo aleatorio
shuffleButton.insertAdjacentElement('afterend', repeatButton);


function updateRepeatButton() {
  repeatButton.classList.toggle(
    'enabled',
    repeatMode !== 'off'
  );

  if (repeatMode === 'off') {
    setIcon(repeatButton, 'repeat', 22);
    repeatButton.title = 'Sin repetición';
  } else if (repeatMode === 'all') {
    setIcon(repeatButton, 'repeat', 22);
    repeatButton.title = 'Repetir todo';
  } else {
    setIcon(repeatButton, 'repeat-one', 22);
    repeatButton.title = 'Repetir una canción';
  }

  repeatButton.setAttribute('aria-label', repeatButton.title);
}



repeatButton.addEventListener('click', () => {
  if (repeatMode === 'off') {
    repeatMode = 'all';
  } else if (repeatMode === 'all') {
    repeatMode = 'one';
  } else {
    repeatMode = 'off';
  }

  updateRepeatButton();
  showPlaybackNotification(repeatButton.title);
});

updateRepeatButton();

function showPlaybackNotification(message) {
  const previous = document.getElementById('playback-notification');

  if (previous) previous.remove();

  const notification = document.createElement('div');
  notification.id = 'playback-notification';
  notification.textContent = message;

  notification.style.position = 'fixed';
  notification.style.bottom = '110px';
  notification.style.left = '50%';
  notification.style.transform = 'translateX(-50%)';
  notification.style.padding = '12px 22px';
  notification.style.borderRadius = '20px';
  notification.style.background = 'rgba(169, 231, 255, 0.35)';
notification.style.backdropFilter = 'blur(12px)';
  notification.style.color = '#205577';
  notification.style.fontWeight = 'bold';
  notification.style.zIndex = '9999';
  notification.style.pointerEvents = 'none';
  notification.style.border = '1px solid rgba(255, 255, 255, 0.35)';
notification.style.boxShadow = '0 4px 16px rgba(30, 100, 150, 0.10)';
notification.style.fontSize = '12px';

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 2000);
}


/* ===================================
   CHRISLODY - MENÚ AGREGAR MÚSICA
   =================================== */


/* ==========================================
   CHRISLODY - MENÚ AGREGAR MÚSICA
   ========================================== */

const addMenu = document.getElementById('add-menu');
const addSongsOption = document.getElementById('add-songs-option');
const addFolderOption = document.getElementById('add-folder-option');

// Cerrar el menú
function closeAddMenu() {
  addMenu.hidden = true;
  addButton.setAttribute('aria-expanded', 'false');
}

// Abrir y cerrar el menú con el botón +
addButton.addEventListener('click', (event) => {
  event.stopPropagation();

  const isOpening = addMenu.hidden;

  addMenu.hidden = !isOpening;

  addButton.setAttribute(
    'aria-expanded',
    String(isOpening)
  );
});

// Agregar archivos musicales individuales
addSongsOption.addEventListener('click', async () => {
  closeAddMenu();
  await addMusicFiles();
});

// Ver y quitar carpetas guardadas
const removeFolderOption = document.getElementById('remove-folder-option');

if (removeFolderOption) {
  removeFolderOption.addEventListener('click', async () => {
    closeAddMenu();
    await showFolderManager();
  });
}

// Agregar una carpeta musical
addFolderOption.addEventListener('click', async () => {
  closeAddMenu();

  await selectMusicFolder();
});

// Cerrar el menú al hacer clic fuera
document.addEventListener('click', (event) => {
  if (!event.target.closest('.add-menu-container')) {
    closeAddMenu();
  }
});

// Cerrar el menú con Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeAddMenu();
  }
});
audio.addEventListener('pause', savePlaybackState);

window.addEventListener('beforeunload', savePlaybackState);

/* ===================================
   CHRISLODY - ATAJOS DE TECLADO
   =================================== */

document.addEventListener('keydown', (event) => {
  const target = event.target;

  // No interferir cuando se está escribiendo
  const isTyping =
    target instanceof HTMLElement &&
    (target.matches('input, textarea, select') ||
      target.isContentEditable);

  if (isTyping) {
    if (event.ctrlKey && event.key.toLowerCase() === 'f') {
      event.preventDefault();
      search.focus();
      search.select();
    }
    return;
  }

  // Ctrl + F: buscar canciones
  if (event.ctrlKey && event.key.toLowerCase() === 'f') {
    event.preventDefault();
    search.focus();
    search.select();
    return;
  }

  // No interferir con otros atajos del sistema
  if (event.altKey || event.metaKey) return;

  // Espacio: reproducir / pausar
  if (event.code === 'Space' && !event.ctrlKey) {
    event.preventDefault();
    togglePlay();
    return;
  }

  // Ctrl + flechas: cambiar canción
  if (event.ctrlKey) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nextSong();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      previousSong();
    }
    return;
  }

  // Flechas: progreso y volumen
  switch (event.key) {
    case 'ArrowRight':
      event.preventDefault();
      if (Number.isFinite(audio.duration)) {
        audio.currentTime = Math.min(
          audio.duration,
          audio.currentTime + 5
        );
      }
      break;

    case 'ArrowLeft':
      event.preventDefault();
      audio.currentTime = Math.max(0, audio.currentTime - 5);
      break;

    case 'ArrowUp':
      event.preventDefault();
      audio.volume = Math.min(1, audio.volume + 0.05);
      volume.value = Math.round(audio.volume * 100);
      volume.dispatchEvent(new Event('input'));
      break;

    case 'ArrowDown':
      event.preventDefault();
      audio.volume = Math.max(0, audio.volume - 0.05);
      volume.value = Math.round(audio.volume * 100);
      volume.dispatchEvent(new Event('input'));
      break;
  }
});

/* ===================================
   CHRISLODY - ESTADÍSTICAS MUSICALES
   =================================== */

const STATS_KEY = 'chrislody-music-stats';

function readMusicStats() {
  try {
    const saved = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');

    const numbers = (list, length) =>
      Array.from({ length }, (_, index) =>
        Array.isArray(list) ? Number(list[index]) || 0 : 0
      );

    return {
      totalSeconds: Number(saved.totalSeconds) || 0,
      songs: saved.songs && typeof saved.songs === 'object'
        ? saved.songs
        : {},
      // Nuevo: segundos por día, por hora y por día de la semana.
      // Empiezan a registrarse desde que usas esta versión.
      days: saved.days && typeof saved.days === 'object'
        ? saved.days
        : {},
      hours: numbers(saved.hours, 24),
      weekdays: numbers(saved.weekdays, 7)
    };
  } catch (error) {
    console.error('[Estadísticas] Error al leer:', error);
    return {
      totalSeconds: 0,
      songs: {},
      days: {},
      hours: numbers0(24),
      weekdays: numbers0(7)
    };
  }
}

function numbers0(length) {
  return Array.from({ length }, () => 0);
}

let musicStats = readMusicStats();

function saveMusicStats() {
  localStorage.setItem(STATS_KEY, JSON.stringify(musicStats));
}

function getSongStats(song) {
  if (!musicStats.songs[song.id]) {
    musicStats.songs[song.id] = {
      title: song.title,
      artist: song.artist,
      album: song.album,
      seconds: 0,
      plays: 0
    };
  }

  return musicStats.songs[song.id];
}

// Cada sesión de reproducción cuenta una sola vez
// después de 30 segundos de escucha real.
let statsSessionSongId = null;
let statsSessionSeconds = 0;
let statsSessionCounted = false;
let statsLastTick = null;

function updateListeningStats() {
  if (audio.paused || audio.ended || audio.readyState < 2) {
    statsLastTick = null;
    return;
  }

  const song = songs[currentIndex];
  if (!song) return;

  if (statsSessionSongId !== song.id) {
    statsSessionSongId = song.id;
    statsSessionSeconds = 0;
    statsSessionCounted = false;
    statsLastTick = null;
  }

  const now = performance.now();

  if (statsLastTick === null) {
    statsLastTick = now;
    return;
  }

  // Evitar contar largos periodos de suspensión del equipo
  const elapsed = Math.min(
    Math.max((now - statsLastTick) / 1000, 0),
    2
  );

  statsLastTick = now;

  const entry = getSongStats(song);

  musicStats.totalSeconds += elapsed;
  entry.seconds += elapsed;
  statsSessionSeconds += elapsed;

  const nowDate = new Date();
  const todayKey = dateKey(nowDate);

  musicStats.days[todayKey] = (musicStats.days[todayKey] || 0) + elapsed;
  musicStats.hours[nowDate.getHours()] += elapsed;
  musicStats.weekdays[nowDate.getDay()] += elapsed;

  if (!statsSessionCounted && statsSessionSeconds >= 30) {
    entry.plays += 1;
    statsSessionCounted = true;
    console.log('[Estadísticas] Reproducción registrada:', song.title);
  }

  const nowMs = Date.now();

  if (nowMs - lastStatsSave >= 10000) {
    lastStatsSave = nowMs;
    saveMusicStats();
  }
}

let lastStatsSave = 0;

setInterval(updateListeningStats, 1000);

audio.addEventListener('play', () => {
  statsLastTick = null;
});

audio.addEventListener('pause', () => {
  statsLastTick = null;
  saveMusicStats();
});

audio.addEventListener('seeking', () => {
  statsLastTick = null;
});

audio.addEventListener('ended', () => {
  statsLastTick = null;
});

window.addEventListener('beforeunload', saveMusicStats);

// ==========================================
// MEOWSICA - RESUMEN DE ESTADÍSTICAS
// ==========================================

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function daysBetween(firstKey, secondKey) {
  const first = new Date(`${firstKey}T00:00:00`);
  const second = new Date(`${secondKey}T00:00:00`);

  return Math.round((second - first) / 86400000);
}

// Días seguidos escuchando música (se cuenta un día con al menos 1 minuto)
function computeStreaks() {
  const activeKeys = Object.entries(musicStats.days)
    .filter(([, seconds]) => seconds >= 60)
    .map(([key]) => key)
    .sort();

  const active = new Set(activeKeys);

  let longest = 0;
  let run = 0;
  let previous = null;

  activeKeys.forEach(key => {
    run = previous && daysBetween(previous, key) === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    previous = key;
  });

  let current = 0;
  const cursor = new Date();

  // Si hoy aún no has escuchado nada, la racha cuenta desde ayer
  if (!active.has(dateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (active.has(dateKey(cursor))) {
    current += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { current, longest, activeDays: activeKeys.length };
}

const DAY_PARTS = [
  { id: 'dawn', hours: [0, 1, 2, 3, 4, 5], label: 'madrugada', icon: 'moon' },
  { id: 'morning', hours: [6, 7, 8, 9, 10, 11], label: 'mañana', icon: 'sun' },
  { id: 'afternoon', hours: [12, 13, 14, 15, 16, 17, 18], label: 'tarde', icon: 'sun' },
  { id: 'night', hours: [19, 20, 21, 22, 23], label: 'noche', icon: 'moon' }
];

function computeHabits() {
  const hours = musicStats.hours;
  const total = hours.reduce((sum, value) => sum + value, 0);

  let bestPart = null;
  let bestPartSeconds = 0;

  DAY_PARTS.forEach(part => {
    const seconds = part.hours.reduce((sum, hour) => sum + hours[hour], 0);

    if (seconds > bestPartSeconds) {
      bestPartSeconds = seconds;
      bestPart = part;
    }
  });

  let peakHour = 0;

  hours.forEach((value, hour) => {
    if (value > hours[peakHour]) peakHour = hour;
  });

  const weekdays = musicStats.weekdays;
  let peakDay = 0;

  weekdays.forEach((value, day) => {
    if (value > weekdays[peakDay]) peakDay = day;
  });

  return {
    total,
    hasData: total >= 600,
    bestPart,
    peakHour,
    peakDay
  };
}

function findLibrarySong(id) {
  return songs.find(song => song.id === id) || null;
}

function findAlbumCover(album, artist) {
  const match = songs.find(song =>
    song.cover &&
    (song.album || '') === (album || '') &&
    (song.artist || '') === (artist || '')
  );

  return match ? match.cover : null;
}

function getMusicStatsSummary() {
  const entries = Object.entries(musicStats.songs).map(
    ([id, data]) => ({ id, ...data })
  );

  const byPlays = (a, b) => (b.plays - a.plays) || (b.seconds - a.seconds);

  const topSongs = [...entries]
    .filter(song => song.plays > 0 || song.seconds >= 30)
    .sort(byPlays)
    .slice(0, 10)
    .map(song => ({
      ...song,
      cover: (findLibrarySong(song.id) || {}).cover || null
    }));

  const artistTotals = {};
  const albumTotals = {};

  entries.forEach(song => {
    const artist = song.artist || 'Artista desconocido';

    if (!artistTotals[artist]) {
      artistTotals[artist] = { artist, seconds: 0, plays: 0 };
    }

    artistTotals[artist].seconds += song.seconds;
    artistTotals[artist].plays += song.plays;

    if (song.album && song.album !== 'Álbum desconocido') {
      const albumKey = `${song.album}||${artist}`;

      if (!albumTotals[albumKey]) {
        albumTotals[albumKey] = {
          album: song.album,
          artist,
          seconds: 0,
          plays: 0
        };
      }

      albumTotals[albumKey].seconds += song.seconds;
      albumTotals[albumKey].plays += song.plays;
    }
  });

  const topArtists = Object.values(artistTotals)
    .filter(item => item.seconds >= 30)
    .sort((a, b) => b.seconds - a.seconds)
    .slice(0, 10);

  const topAlbums = Object.values(albumTotals)
    .filter(item => item.seconds >= 30)
    .sort((a, b) => b.seconds - a.seconds)
    .slice(0, 10)
    .map(item => ({
      ...item,
      cover: findAlbumCover(item.album, item.artist)
    }));

  const totalPlays = entries.reduce((total, song) => total + song.plays, 0);

  return {
    totalSeconds: musicStats.totalSeconds,
    totalPlays,
    distinctSongs: entries.filter(
      song => song.plays > 0 || song.seconds >= 30
    ).length,
    topSongs,
    topArtists,
    topAlbums,
    streak: computeStreaks(),
    habits: computeHabits()
  };
}

function hasEnoughStats(stats) {
  return stats.totalSeconds >= 60 && stats.topSongs.length > 0;
}

/* ==========================================
   AYUDAS PARA CREAR ELEMENTOS
   ========================================== */

function wEl(tag, className, text) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  return element;
}

function wIcon(name, size, className) {
  const box = wEl('span', className || 'ws-icon');
  setIcon(box, name, size);
  return box;
}

function plural(count, one, many) {
  return count === 1 ? one : many;
}

function formatListeningTime(seconds) {
  const totalMinutes = Math.floor(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0) {
    return `${hours} h ${minutes} min`;
  }

  if (minutes > 0) {
    return `${minutes} min`;
  }

  return `${Math.floor(seconds)} s`;
}

const WEEKDAY_NAMES = [
  'domingos', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábados'
];

function formatHour(hour) {
  return `${String(hour).padStart(2, '0')}:00`;
}

/* ==========================================
   PÁGINA DE ESTADÍSTICAS
   ========================================== */

function createStatCard(iconName, value, label) {
  const card = wEl('div', 'ws-card');

  const icon = wIcon(iconName, 22, 'ws-card-icon');
  const number = wEl('strong', '', value);
  const description = wEl('small', '', label);

  card.append(icon, number, description);
  return card;
}

function createCoverThumb(cover, className) {
  const thumb = wEl('div', className || 'ws-thumb');

  if (cover) {
    const image = document.createElement('img');
    image.src = cover;
    image.alt = '';
    thumb.appendChild(image);
  } else {
    setIcon(thumb, 'music', 18);
  }

  return thumb;
}

function createRanking(title, iconName, rows, emptyText) {
  const section = wEl('section', 'ws-ranking');

  const heading = wEl('h3');
  heading.append(wIcon(iconName, 18, 'ws-heading-icon'), document.createTextNode(title));
  section.appendChild(heading);

  if (!rows.length) {
    section.appendChild(wEl('p', 'ws-empty', emptyText));
    return section;
  }

  const maximum = Math.max(1, ...rows.map(row => row.value));

  rows.forEach((row, index) => {
    const item = wEl('div', 'ws-rank-row');

    const position = wEl('span', 'ws-rank-pos', String(index + 1));
    const thumb = createCoverThumb(row.cover);

    const info = wEl('div', 'ws-rank-info');
    info.append(wEl('strong', '', row.name), wEl('small', '', row.sub));

    const count = wEl('span', 'ws-rank-count', row.label);

    const track = wEl('div', 'ws-rank-bar');
    const fill = wEl('i');
    fill.style.width = `${(row.value / maximum) * 100}%`;
    track.appendChild(fill);

    const top = wEl('div', 'ws-rank-top');
    top.append(position, thumb, info, count);

    item.append(top, track);
    section.appendChild(item);
  });

  return section;
}

function createBars(values, labels, highlight, titleFor) {
  const maximum = Math.max(1, ...values);
  const bars = wEl('div', 'ws-bars');

  values.forEach((value, index) => {
    const column = wEl('div', 'ws-bar-col');
    const bar = wEl('i');

    bar.style.height = `${Math.max(4, (value / maximum) * 100)}%`;
    column.title = titleFor(index, value);

    if (index === highlight && value > 0) column.classList.add('is-peak');

    column.appendChild(bar);

    const label = wEl('span', '', labels[index] || '');
    column.appendChild(label);

    bars.appendChild(column);
  });

  return bars;
}

function createHabitsSection(stats) {
  const section = wEl('section', 'ws-habits');

  const heading = wEl('h3');
  heading.append(wIcon('clock', 18, 'ws-heading-icon'), document.createTextNode('¿Cuándo escuchas?'));
  section.appendChild(heading);

  if (!stats.habits.hasData) {
    section.appendChild(wEl(
      'p',
      'ws-empty',
      'Estoy aprendiendo a qué horas escuchas música. Vuelve en unos días ♡'
    ));
    return section;
  }

  const hourLabels = Array.from({ length: 24 }, (_, hour) =>
    [0, 6, 12, 18, 23].includes(hour) ? String(hour) : ''
  );

  const dayLabels = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

  const hoursBlock = wEl('div', 'ws-habit-block');
  hoursBlock.append(
    wEl('p', 'ws-habit-title', `Tu hora favorita: ${formatHour(stats.habits.peakHour)}`),
    createBars(
      musicStats.hours,
      hourLabels,
      stats.habits.peakHour,
      (hour, value) => `${formatHour(hour)} · ${formatListeningTime(value)}`
    )
  );

  const daysBlock = wEl('div', 'ws-habit-block');
  daysBlock.append(
    wEl('p', 'ws-habit-title', `Tu día favorito: ${WEEKDAY_NAMES[stats.habits.peakDay]}`),
    createBars(
      musicStats.weekdays,
      dayLabels,
      stats.habits.peakDay,
      (day, value) => `${WEEKDAY_NAMES[day]} · ${formatListeningTime(value)}`
    )
  );

  section.append(hoursBlock, daysBlock);
  return section;
}

function createWrappedBanner(stats) {
  const ready = hasEnoughStats(stats);

  const banner = wEl('div', 'ws-banner');
  banner.classList.toggle('is-locked', !ready);

  const bubbles = wEl('div', 'ws-banner-bubbles');
  bubbles.setAttribute('aria-hidden', 'true');
  bubbles.append(wEl('i'), wEl('i'), wEl('i'));

  const text = wEl('div', 'ws-banner-text');
  text.append(
    wEl('span', 'ws-banner-tag', 'NUEVO ✦'),
    wEl('h3', '', 'Tu Meowsica Wrapped'),
    wEl(
      'p',
      '',
      ready
        ? 'Un recorrido por tus canciones, artistas y momentos favoritos ♡'
        : 'Escucha un poco de música y se desbloqueará tu resumen ♡'
    )
  );

  const button = wEl('button', 'ws-banner-button');
  button.type = 'button';
  button.disabled = !ready;
  setIconWithText(button, 'sparkle', 'Ver mi Wrapped', 18);
  button.addEventListener('click', openWrapped);

  banner.append(bubbles, text, button);
  return banner;
}

function renderMusicStatistics() {
  const stats = getMusicStatsSummary();

  libraryContent.replaceChildren();
  libraryContent.classList.add('stats-content');

  const header = wEl('div', 'stats-header');
  header.append(
    wEl('h2', '', 'Estadísticas ♡'),
    wEl('p', '', 'Meowsica · Tu actividad musical')
  );

  const cards = wEl('div', 'ws-cards');
  cards.append(
    createStatCard('clock', formatListeningTime(stats.totalSeconds), 'Tiempo escuchado'),
    createStatCard('headphones', stats.totalPlays.toLocaleString('es'), 'Reproducciones'),
    createStatCard('music', stats.distinctSongs.toLocaleString('es'), 'Canciones distintas'),
    createStatCard(
      'flame',
      `${stats.streak.current} ${plural(stats.streak.current, 'día', 'días')}`,
      'Racha actual'
    )
  );

  const rankings = wEl('div', 'ws-rankings');
  rankings.append(
    createRanking(
      'Tus canciones más escuchadas',
      'music',
      stats.topSongs.map(song => ({
        cover: song.cover,
        name: song.title,
        sub: song.artist,
        label: `${song.plays} ${plural(song.plays, 'vez', 'veces')}`,
        value: song.plays || song.seconds / 60
      })),
      'Todavía no hay datos para mostrar ♡'
    ),
    createRanking(
      'Tus artistas favoritos',
      'star',
      stats.topArtists.map(item => ({
        cover: null,
        name: item.artist,
        sub: formatListeningTime(item.seconds),
        label: `${item.plays} ${plural(item.plays, 'reproducción', 'reproducciones')}`,
        value: item.seconds
      })),
      'Todavía no hay datos para mostrar ♡'
    )
  );

  const albums = createRanking(
    'Tus álbumes más escuchados',
    'disc',
    stats.topAlbums.map(item => ({
      cover: item.cover,
      name: item.album,
      sub: item.artist,
      label: formatListeningTime(item.seconds),
      value: item.seconds
    })),
    'Todavía no hay datos para mostrar ♡'
  );
  albums.classList.add('ws-wide');

  libraryContent.append(
    header,
    createWrappedBanner(stats),
    cards,
    rankings,
    albums,
    createHabitsSection(stats)
  );
}

// Mantener las estadísticas actualizadas mientras
// la pestaña esté abierta (sin molestar al Wrapped).
setInterval(() => {
  if (activeTab === 'stats' && !document.getElementById('wrapped-overlay')) {
    renderLibrary({ keepScroll: true });
  }
}, 5000);


/* ==========================================
   MEOWSICA WRAPPED
   Un recorrido en diapositivas por tu música.
   ========================================== */

const WRAPPED_SLIDE_MS = 8000;
let wrappedState = null;

function funFactForTime(seconds) {
  const movies = seconds / 7200;

  if (movies >= 1) {
    const count = Math.floor(movies);
    return `Eso equivale a ver ${count} ${plural(count, 'película', 'películas')} seguidas`;
  }

  const songsCount = Math.max(1, Math.round(seconds / 200));
  return `Eso son como ${songsCount} ${plural(songsCount, 'canción completa', 'canciones completas')}`;
}

function bigTime(seconds) {
  const totalMinutes = Math.floor(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours >= 1) {
    return {
      value: hours,
      unit: plural(hours, 'hora', 'horas'),
      extra: minutes ? `y ${minutes} min` : ''
    };
  }

  return {
    value: Math.max(1, totalMinutes),
    unit: plural(totalMinutes, 'minuto', 'minutos'),
    extra: ''
  };
}

function personalityFor(stats) {
  const part = stats.habits.hasData ? stats.habits.bestPart : null;

  const loyalty = stats.totalPlays > 0 && stats.topSongs.length
    ? stats.topSongs[0].plays / stats.totalPlays
    : 0;

  const byPart = {
    dawn: ['Luna de madrugada', 'Tu música acompaña las horas en que el mundo duerme.'],
    morning: ['Amanecer sonoro', 'Empiezas el día con música y se nota.'],
    afternoon: ['Tarde de cristal', 'Tu banda sonora brilla cuando el sol está en lo más alto.'],
    night: ['Noche de burbujas', 'Cuando cae la noche, tu música se enciende.']
  };

  const [name, line] = part
    ? byPart[part.id]
    : ['Corazón musical', 'Cada canción que eliges cuenta una parte de ti.'];

  let trait = 'Tu biblioteca todavía se está llenando de historias.';

  if (stats.totalPlays >= 5 && loyalty >= 0.3) {
    trait = 'Cuando encuentras una canción que te gusta, la repites sin parar.';
  } else if (stats.distinctSongs >= 15 && stats.totalPlays / stats.distinctSongs <= 3) {
    trait = 'Te encanta explorar: pocas veces repites la misma canción.';
  }

  return { name, line, trait };
}

function buildWrappedSlides(stats) {
  const slides = [];
  const topSong = stats.topSongs[0];
  const topArtist = stats.topArtists[0];
  const topAlbum = stats.topAlbums[0];

  // 1. Bienvenida
  slides.push({
    theme: 'aqua',
    build() {
      const slide = wEl('div', 'wr-content wr-center');
      slide.append(
        wIcon('sparkle', 64, 'wr-hero-icon'),
        wEl('p', 'wr-kicker', 'Meowsica presenta'),
        wEl('h1', 'wr-title', 'Tu Wrapped'),
        wEl('p', 'wr-lead', 'Un recorrido por todo lo que has escuchado ♡'),
        wEl('p', 'wr-hint', 'Toca para continuar')
      );
      return slide;
    }
  });

  // 2. Tiempo
  slides.push({
    theme: 'lilac',
    build() {
      const time = bigTime(stats.totalSeconds);
      const number = wEl('span', 'wr-number', '0');
      number.dataset.count = String(time.value);

      const line = wEl('div', 'wr-bigline');
      line.append(number, wEl('span', 'wr-unit', time.unit));

      const slide = wEl('div', 'wr-content wr-center');
      slide.append(
        wIcon('clock', 52, 'wr-hero-icon'),
        wEl('p', 'wr-kicker', 'Hasta ahora has escuchado'),
        line
      );

      if (time.extra) slide.appendChild(wEl('p', 'wr-lead', time.extra));

      slide.appendChild(wEl('p', 'wr-sub', funFactForTime(stats.totalSeconds)));
      return slide;
    }
  });

  // 3. Reproducciones
  slides.push({
    theme: 'mint',
    build() {
      const number = wEl('span', 'wr-number', '0');
      number.dataset.count = String(stats.totalPlays);

      const line = wEl('div', 'wr-bigline');
      line.append(number, wEl('span', 'wr-unit', plural(stats.totalPlays, 'reproducción', 'reproducciones')));

      const slide = wEl('div', 'wr-content wr-center');
      slide.append(
        wIcon('headphones', 52, 'wr-hero-icon'),
        wEl('p', 'wr-kicker', 'Le diste play'),
        line,
        wEl(
          'p',
          'wr-sub',
          `entre ${stats.distinctSongs} ${plural(stats.distinctSongs, 'canción distinta', 'canciones distintas')}`
        )
      );
      return slide;
    }
  });

  // 4. Canción número uno
  slides.push({
    theme: 'pink',
    build() {
      const slide = wEl('div', 'wr-content wr-center');

      const cover = createCoverThumb(topSong.cover, 'wr-cover');
      const crown = wIcon('crown', 58, 'wr-crown');
      const coverWrap = wEl('div', 'wr-cover-wrap');
      coverWrap.append(cover, crown);

      slide.append(
        wEl('p', 'wr-kicker', 'Tu canción favorita'),
        coverWrap,
        wEl('h2', 'wr-name', topSong.title),
        wEl('p', 'wr-lead', topSong.artist),
        wEl(
          'p',
          'wr-sub',
          `${topSong.plays} ${plural(topSong.plays, 'reproducción', 'reproducciones')} · ${formatListeningTime(topSong.seconds)}`
        )
      );
      return slide;
    }
  });

  // 5. Top 5 canciones
  if (stats.topSongs.length > 1) {
    slides.push({
      theme: 'aqua',
      build() {
        const slide = wEl('div', 'wr-content');
        slide.appendChild(wEl('p', 'wr-kicker wr-left', 'Tus canciones del momento'));

        const list = wEl('ol', 'wr-list');

        stats.topSongs.slice(0, 5).forEach((song, index) => {
          const item = wEl('li', 'wr-list-item');
          item.style.animationDelay = `${index * 110}ms`;

          const info = wEl('div', 'wr-list-info');
          info.append(wEl('strong', '', song.title), wEl('small', '', song.artist));

          item.append(
            wEl('span', 'wr-list-pos', String(index + 1)),
            createCoverThumb(song.cover, 'wr-list-cover'),
            info,
            wEl('span', 'wr-list-count', `${song.plays}×`)
          );

          list.appendChild(item);
        });

        slide.appendChild(list);
        return slide;
      }
    });
  }

  // 6. Artista número uno
  if (topArtist) {
    slides.push({
      theme: 'lilac',
      build() {
        const slide = wEl('div', 'wr-content wr-center');

        slide.append(
          wIcon('star', 52, 'wr-hero-icon'),
          wEl('p', 'wr-kicker', 'Tu artista #1'),
          wEl('h2', 'wr-name wr-huge', topArtist.artist),
          wEl('p', 'wr-lead', `${formatListeningTime(topArtist.seconds)} escuchando su música`)
        );

        const others = stats.topArtists.slice(1, 5);

        if (others.length) {
          const chips = wEl('div', 'wr-chips');
          others.forEach(item => chips.appendChild(wEl('span', 'wr-chip', item.artist)));
          slide.append(wEl('p', 'wr-hint', 'También te acompañaron'), chips);
        }

        return slide;
      }
    });
  }

  // 7. Álbum favorito
  if (topAlbum) {
    slides.push({
      theme: 'sunset',
      build() {
        const slide = wEl('div', 'wr-content wr-center');
        slide.append(
          wEl('p', 'wr-kicker', 'Tu álbum favorito'),
          createCoverThumb(topAlbum.cover, 'wr-cover'),
          wEl('h2', 'wr-name', topAlbum.album),
          wEl('p', 'wr-lead', topAlbum.artist),
          wEl('p', 'wr-sub', `${formatListeningTime(topAlbum.seconds)} dentro de este álbum`)
        );
        return slide;
      }
    });
  }

  // 8. Momento del día
  if (stats.habits.hasData && stats.habits.bestPart) {
    slides.push({
      theme: stats.habits.bestPart.id === 'night' || stats.habits.bestPart.id === 'dawn' ? 'night' : 'mint',
      build() {
        const part = stats.habits.bestPart;
        const slide = wEl('div', 'wr-content wr-center');

        slide.append(
          wIcon(part.icon, 64, 'wr-hero-icon'),
          wEl('p', 'wr-kicker', 'Tu momento del día'),
          wEl('h2', 'wr-name wr-huge', `La ${part.label}`),
          wEl('p', 'wr-lead', `Tu hora favorita es ${formatHour(stats.habits.peakHour)}`),
          wEl('p', 'wr-sub', `Sueles escuchar más los ${WEEKDAY_NAMES[stats.habits.peakDay]}`)
        );
        return slide;
      }
    });
  }

  // 9. Racha
  if (stats.streak.longest >= 2) {
    slides.push({
      theme: 'pink',
      build() {
        const number = wEl('span', 'wr-number', '0');
        number.dataset.count = String(stats.streak.longest);

        const line = wEl('div', 'wr-bigline');
        line.append(number, wEl('span', 'wr-unit', plural(stats.streak.longest, 'día', 'días')));

        const slide = wEl('div', 'wr-content wr-center');
        slide.append(
          wIcon('flame', 56, 'wr-hero-icon'),
          wEl('p', 'wr-kicker', 'Tu racha más larga'),
          line,
          wEl(
            'p',
            'wr-sub',
            stats.streak.current >= 2
              ? `¡Y llevas ${stats.streak.current} días seguidos ahora mismo!`
              : 'escuchando música sin parar ♡'
          )
        );
        return slide;
      }
    });
  }

  // 10. Personalidad
  slides.push({
    theme: 'night',
    build() {
      const personality = personalityFor(stats);
      const slide = wEl('div', 'wr-content wr-center');

      slide.append(
        wIcon('sparkle', 52, 'wr-hero-icon'),
        wEl('p', 'wr-kicker', 'Tu personalidad musical'),
        wEl('h2', 'wr-name wr-huge', personality.name),
        wEl('p', 'wr-lead', personality.line),
        wEl('p', 'wr-sub', personality.trait)
      );
      return slide;
    }
  });

  // 11. Resumen final (se puede guardar como imagen)
  slides.push({
    theme: 'aqua',
    isLast: true,
    build() {
      const slide = wEl('div', 'wr-content wr-center');

      const card = wEl('div', 'wr-summary');
      card.id = 'wrapped-summary-card';

      const head = wEl('div', 'wr-summary-head');
      head.append(
        wIcon('sparkle', 22, 'wr-summary-icon'),
        wEl('strong', '', 'Meowsica Wrapped')
      );

      const time = bigTime(stats.totalSeconds);
      const facts = wEl('div', 'wr-summary-facts');

      const factTime = wEl('div');
      factTime.append(wEl('strong', '', `${time.value} ${time.unit}`), wEl('small', '', 'escuchadas'));

      const factPlays = wEl('div');
      factPlays.append(
        wEl('strong', '', stats.totalPlays.toLocaleString('es')),
        wEl('small', '', 'reproducciones')
      );

      facts.append(factTime, factPlays);

      card.append(head, facts);

      if (topArtist) {
        const artistLine = wEl('p', 'wr-summary-artist');
        artistLine.append(
          wEl('small', '', 'Artista #1'),
          wEl('strong', '', topArtist.artist)
        );
        card.appendChild(artistLine);
      }

      const list = wEl('ol', 'wr-summary-list');

      stats.topSongs.slice(0, 3).forEach((song, index) => {
        const item = wEl('li');
        const info = wEl('div');
        info.append(wEl('strong', '', song.title), wEl('small', '', song.artist));

        item.append(
          wEl('span', '', String(index + 1)),
          createCoverThumb(song.cover, 'wr-list-cover'),
          info
        );
        list.appendChild(item);
      });

      card.appendChild(list);
      card.appendChild(wEl('p', 'wr-summary-foot', 'Gracias por escuchar conmigo ♡'));

      const actions = wEl('div', 'wr-actions');

      const save = wEl('button', 'wr-button');
      save.type = 'button';
      setIconWithText(save, 'download', 'Guardar imagen', 18);
      save.addEventListener('click', event => {
        event.stopPropagation();
        saveWrappedCard(save);
      });

      const close = wEl('button', 'wr-button wr-button-ghost');
      close.type = 'button';
      close.textContent = 'Cerrar';
      close.addEventListener('click', event => {
        event.stopPropagation();
        closeWrapped();
      });

      actions.append(save, close);
      slide.append(card, actions);
      return slide;
    }
  });

  return slides;
}

async function saveWrappedCard(button) {
  const card = document.getElementById('wrapped-summary-card');

  if (!card || !window.chrislody?.saveWrappedImage) {
    showPlaybackNotification('No se pudo guardar la imagen');
    return;
  }

  const rect = card.getBoundingClientRect();

  button.disabled = true;

  try {
    const saved = await window.chrislody.saveWrappedImage({
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height
    });

    if (saved) showPlaybackNotification('¡Imagen guardada! ♡');
  } catch (error) {
    console.error('No se pudo guardar el Wrapped:', error);
    showPlaybackNotification('No se pudo guardar la imagen');
  } finally {
    button.disabled = false;
  }
}

function runCountUps(root) {
  root.querySelectorAll('[data-count]').forEach(node => {
    const target = Number(node.dataset.count) || 0;
    const start = performance.now();
    const duration = 1300;

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      node.textContent = Math.round(target * eased).toLocaleString('es');

      if (progress < 1 && node.isConnected) {
        requestAnimationFrame(frame);
      }
    }

    requestAnimationFrame(frame);
  });
}

function openWrapped() {
  const stats = getMusicStatsSummary();

  if (!hasEnoughStats(stats)) {
    showPlaybackNotification('Escucha un poco de música primero ♡');
    return;
  }

  closeWrapped();

  const slides = buildWrappedSlides(stats);

  const overlay = wEl('div', 'wrapped-overlay');
  overlay.id = 'wrapped-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Meowsica Wrapped');

  const bubbles = wEl('div', 'wr-bubbles');
  bubbles.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 7; i += 1) bubbles.appendChild(wEl('i'));

  const progress = wEl('div', 'wr-progress');
  slides.forEach((slide, index) => {
    const segment = wEl('span', 'wr-seg');
    segment.appendChild(wEl('i'));
    segment.addEventListener('click', event => {
      event.stopPropagation();
      goToSlide(index);
    });
    progress.appendChild(segment);
  });

  const stage = wEl('div', 'wr-stage');

  const pauseButton = wEl('button', 'wr-icon-button wr-pause');
  pauseButton.type = 'button';
  pauseButton.setAttribute('aria-label', 'Pausar avance automático');
  setIcon(pauseButton, 'pause', 18);
  pauseButton.addEventListener('click', event => {
    event.stopPropagation();
    const paused = overlay.classList.toggle('is-paused');
    setIcon(pauseButton, paused ? 'play' : 'pause', 18);
  });

  const closeButton = wEl('button', 'wr-icon-button wr-close');
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', 'Cerrar Wrapped');
  setIcon(closeButton, 'close', 16);
  closeButton.addEventListener('click', event => {
    event.stopPropagation();
    closeWrapped();
  });

  const previousZone = wEl('button', 'wr-zone wr-zone-prev');
  previousZone.type = 'button';
  previousZone.setAttribute('aria-label', 'Anterior');
  previousZone.addEventListener('click', () => goToSlide(wrappedState.index - 1));

  const nextZone = wEl('button', 'wr-zone wr-zone-next');
  nextZone.type = 'button';
  nextZone.setAttribute('aria-label', 'Siguiente');
  nextZone.addEventListener('click', () => goToSlide(wrappedState.index + 1));

  overlay.append(bubbles, stage, previousZone, nextZone, progress, pauseButton, closeButton);
  document.body.appendChild(overlay);

  // Avance automático cuando termina la barra de la diapositiva actual
  progress.addEventListener('animationend', event => {
    const segment = event.target.parentElement;

    if (segment && segment.classList.contains('is-active') && wrappedState) {
      goToSlide(wrappedState.index + 1);
    }
  });

  function onKey(event) {
    // Si un botón tiene el foco, Enter y Espacio lo activan a él
    const onButton =
      event.target instanceof HTMLElement && event.target.closest('button');

    if (onButton && (event.key === ' ' || event.key === 'Enter')) return;

    const handled = {
      ArrowRight: () => goToSlide(wrappedState.index + 1),
      ArrowLeft: () => goToSlide(wrappedState.index - 1),
      ' ': () => goToSlide(wrappedState.index + 1),
      Enter: () => goToSlide(wrappedState.index + 1),
      Escape: () => closeWrapped()
    };

    if (handled[event.key]) {
      event.preventDefault();
      event.stopImmediatePropagation();
      handled[event.key]();
    }
  }

  window.addEventListener('keydown', onKey, true);

  wrappedState = {
    overlay,
    stage,
    progress,
    slides,
    index: -1,
    onKey
  };

  goToSlide(0);
}

function goToSlide(index) {
  if (!wrappedState) return;

  const { slides, stage, overlay, progress } = wrappedState;

  if (index < 0) index = 0;

  if (index >= slides.length) {
    // Después de la última diapositiva, se cierra
    closeWrapped();
    return;
  }

  wrappedState.index = index;

  const slideData = slides[index];

  overlay.dataset.theme = slideData.theme;
  overlay.classList.toggle('is-last', Boolean(slideData.isLast));

  const frame = wEl('div', 'wr-slide');
  frame.appendChild(slideData.build());
  stage.replaceChildren(frame);

  [...progress.children].forEach((segment, position) => {
    segment.className = 'wr-seg';

    if (position < index) {
      segment.classList.add('is-done');
    } else if (position === index) {
      segment.classList.add(slideData.isLast ? 'is-done' : 'is-active');
      segment.firstChild.style.animationDuration = `${WRAPPED_SLIDE_MS}ms`;
    }
  });

  runCountUps(frame);
}

function closeWrapped() {
  const overlay = document.getElementById('wrapped-overlay');

  if (wrappedState) {
    window.removeEventListener('keydown', wrappedState.onKey, true);
  }

  wrappedState = null;

  if (overlay) overlay.remove();

  if (activeTab === 'stats') {
    renderLibrary({ keepScroll: true });
  }
}

/* ==========================================
   MEOWSICA - CORAZONES COMO ICONOS
   Cualquier ♡ o ♥ que aparezca en un texto de la app
   se convierte automáticamente en un corazón de gel.
   ========================================== */

const HEART_CHARS = /[♡♥]/;
const HEART_SPLIT = /[♡♥]/g;

function convertHeartTextNode(textNode) {
  const parent = textNode.parentElement;

  if (!parent || parent.closest('script, style, textarea, input')) return;

  const parts = textNode.nodeValue.split(HEART_SPLIT);
  const fragment = document.createDocumentFragment();

  parts.forEach((part, index) => {
    if (part) fragment.appendChild(document.createTextNode(part));

    if (index < parts.length - 1) {
      const heart = document.createElement('span');
      heart.className = 'inline-heart';
      heart.innerHTML = iconSVG('heart-filled', 16);
      fragment.appendChild(heart);
    }
  });

  textNode.replaceWith(fragment);
}

function convertHeartsIn(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    if (HEART_CHARS.test(root.nodeValue)) convertHeartTextNode(root);
    return;
  }

  if (root.nodeType !== Node.ELEMENT_NODE) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const found = [];

  while (walker.nextNode()) {
    if (HEART_CHARS.test(walker.currentNode.nodeValue)) {
      found.push(walker.currentNode);
    }
  }

  found.forEach(convertHeartTextNode);
}

const heartObserver = new MutationObserver(mutations => {
  mutations.forEach(mutation => {
    if (mutation.type === 'characterData') {
      convertHeartsIn(mutation.target);
      return;
    }

    mutation.addedNodes.forEach(convertHeartsIn);
  });
});

heartObserver.observe(document.body, {
  childList: true,
  characterData: true,
  subtree: true
});

convertHeartsIn(document.body);


/* ==========================================
   CHRISLODY - PANTALLA DE INICIO
   ========================================== */

function homeHeading(text) {
  const heading = document.createElement('h3');
  heading.className = 'home-section-title';
  heading.textContent = text;
  return heading;
}

function homeEmpty(text) {
  const message = document.createElement('p');
  message.className = 'home-empty';
  message.textContent = text;
  return message;
}

function homeSongCard(song) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'home-song-card';

  const cover = document.createElement('div');
  cover.className = 'home-song-cover';

  if (song.cover) {
    const image = document.createElement('img');
    image.src = song.cover;
    image.alt = '';
    cover.appendChild(image);
  } else {
    setIcon(cover, 'music', 30);
  }

  const info = document.createElement('div');
  info.className = 'home-song-info';

  const name = document.createElement('strong');
  name.textContent = song.title;

  const artist = document.createElement('small');
  artist.textContent = song.artist;

  info.append(name, artist);

  const play = document.createElement('span');
  play.className = 'home-play-symbol';
  setIcon(play, 'play', 18);

  card.append(cover, info, play);

  card.addEventListener('click', () => {
    const index = songs.findIndex(item => item.id === song.id);
    if (index !== -1) loadSong(index);
  });

  return card;
}

function homeAlbumCard(album) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'home-album-card';

  const cover = document.createElement('div');
  cover.className = 'home-album-cover';

  if (album.cover) {
    const image = document.createElement('img');
    image.src = album.cover;
    image.alt = '';
    cover.appendChild(image);
  } else {
    setIcon(cover, 'music', 30);
  }

  const name = document.createElement('strong');
  name.textContent = album.name;

  const artist = document.createElement('small');
  artist.textContent = album.artist;

  card.append(cover, name, artist);

  card.addEventListener('click', () => {
    activeTab = 'albums';
    openedPlaylistId = null;
    openedAlbumKey = album.key;
    updateHomeNavigation();
    renderLibrary();
  });

  return card;
}

function updateHomeNavigation() {
  document.querySelectorAll('[data-tab]').forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.tab === activeTab
    );
  });
}

function renderHome() {
  libraryContent.replaceChildren();
  libraryContent.classList.add('home-content');

  const header = document.createElement('div');
  header.className = 'home-header';

  const title = document.createElement('h2');
  title.textContent = 'Bienvenidos a Meowsica ♡';

  const subtitle = document.createElement('p');
  subtitle.textContent = 'Tu rincón musical';

  header.append(title, subtitle);
  libraryContent.appendChild(header);

  // 1. CONTINUAR ESCUCHANDO

  const continueSection = document.createElement('section');
  continueSection.className = 'home-section';

  continueSection.appendChild(
    homeHeading('♡ Continuar escuchando')
  );

  const currentSong = songs[currentIndex];

  if (currentSong) {
    const card = homeSongCard(currentSong);
    card.classList.add('home-continue-card');

    // Reanudar la canción actual en lugar de reiniciarla.

    card.addEventListener('click', event => {
      event.stopImmediatePropagation();
      if (audio.paused) {
        audio.play().catch(console.error);
      }
    }, { capture: true });

    continueSection.appendChild(card);
  } else {
    continueSection.appendChild(
      homeEmpty('Todavía no has seleccionado una canción ♡')
    );
  }

  libraryContent.appendChild(continueSection);

  // 2. FAVORITOS

  const favoritesSection = document.createElement('section');
  favoritesSection.className = 'home-section';

  favoritesSection.appendChild(
    homeHeading('✦ Tus favoritos')
  );

  const favoriteSongs = songs
    .filter(song => favorites.has(song.id))
    .slice(0, 4);

  if (favoriteSongs.length) {
    const grid = document.createElement('div');
    grid.className = 'home-songs-grid';

    favoriteSongs.forEach(song => {
      grid.appendChild(homeSongCard(song));
    });

    favoritesSection.appendChild(grid);
  } else {
    favoritesSection.appendChild(
      homeEmpty('Tus canciones favoritas aparecerán aquí ♡')
    );
  }

  libraryContent.appendChild(favoritesSection);

  // 3. ÁLBUMES

  const albumsSection = document.createElement('section');
  albumsSection.className = 'home-section';

  albumsSection.appendChild(
    homeHeading('♫ Tus álbumes')
  );

  const albums = [...getAlbums().values()].slice(0, 6);

  if (albums.length) {
    const grid = document.createElement('div');
    grid.className = 'home-albums-grid';

    albums.forEach(album => {
      grid.appendChild(homeAlbumCard(album));
    });

    albumsSection.appendChild(grid);
  } else {
    albumsSection.appendChild(
      homeEmpty('Tus álbumes aparecerán aquí ♡')
    );
  }

  libraryContent.appendChild(albumsSection);

  // 4. PLAYLISTS

  const playlistsSection = document.createElement('section');
  playlistsSection.className = 'home-section';

  playlistsSection.appendChild(
    homeHeading('🍄 Tus playlists')
  );

  if (playlists.length) {
    const grid = document.createElement('div');
    grid.className = 'home-playlists-grid';

    playlists.slice(0, 4).forEach(playlist => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'home-playlist-card';

      const symbol = document.createElement('span');
      setIcon(symbol, 'music', 30);

      const info = document.createElement('div');

      const name = document.createElement('strong');
      name.textContent = playlist.name;

      const count = document.createElement('small');
      count.textContent =
        `${playlist.songIds.length} canciones`;

      info.append(name, count);
      card.append(symbol, info);

      card.addEventListener('click', () => {
        activeTab = 'playlists';
        openedAlbumKey = null;
        openedPlaylistId = playlist.id;
        updateHomeNavigation();
        renderLibrary();
      });

      grid.appendChild(card);
    });

    playlistsSection.appendChild(grid);
  } else {
    playlistsSection.appendChild(
      homeEmpty('Crea tu primera playlist ♡')
    );
  }

  libraryContent.appendChild(playlistsSection);
}

/* ==========================================
   MEOWSICA - CONTROLES MULTIMEDIA DEL SISTEMA
   ========================================== */

function updateMediaSession(song) {
  if (!('mediaSession' in navigator) || !song) return;

  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title,
      artist: song.artist,
      album: song.album,
      artwork: song.cover ? [{ src: song.cover }] : []
    });
  } catch (error) {
    console.warn('[Meowsica] No se pudo actualizar MediaSession:', error);
  }
}

function setupMediaSession() {
  if (!('mediaSession' in navigator)) return;

  const handlers = {
    play: () => {
      if (currentIndex === -1) {
        togglePlay();
      } else {
        audio.play().catch(console.error);
      }
    },
    pause: () => audio.pause(),
    previoustrack: previousSong,
    nexttrack: nextSong,
    seekbackward: () => {
      audio.currentTime = Math.max(0, audio.currentTime - 10);
    },
    seekforward: () => {
      if (Number.isFinite(audio.duration)) {
        audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
      }
    },
    seekto: details => {
      if (
        Number.isFinite(details.seekTime) &&
        Number.isFinite(audio.duration)
      ) {
        audio.currentTime = Math.min(details.seekTime, audio.duration);
      }
    }
  };

  Object.entries(handlers).forEach(([action, handler]) => {
    try {
      navigator.mediaSession.setActionHandler(action, handler);
    } catch (error) {
      // Algunas acciones pueden no estar disponibles; se ignoran.
    }
  });
}

/* ==========================================
   MEOWSICA - INICIO DE ICONOS, CONTROLES MULTIMEDIA Y BARRAS
   ========================================== */

function paintSlider(input) {
  const min = Number(input.min) || 0;
  const max = Number(input.max) || 100;
  const percent = ((Number(input.value) - min) / (max - min)) * 100;

  input.style.setProperty('--fill', `${Math.max(0, Math.min(100, percent))}%`);
}

function paintSliders() {
  paintSlider(progress);
  paintSlider(volume);
}

progress.addEventListener('input', paintSliders);
volume.addEventListener('input', paintSliders);
audio.addEventListener('timeupdate', paintSliders);
audio.addEventListener('loadedmetadata', paintSliders);
audio.addEventListener('emptied', paintSliders);

applyStaticIcons();
setupMediaSession();
paintSliders();