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
  favoriteButton.textContent =
    song && favorites.has(song.id) ? '♥' : '♡';
}

function updateCover(song) {
  const cover = document.getElementById('album-cover');
  cover.replaceChildren();

  if (!song.cover) {
    cover.textContent = '♫';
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
  add.textContent = '＋';
  add.title = 'Agregar a playlist';

  add.addEventListener('click', () => {
    showPlaylistSelector(song);
  });

  const play = document.createElement('button');
  play.textContent = '▶';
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
  removeFavorite.textContent = '♥';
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
coverButton.textContent = '🖼 Elegir portada ♡';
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
  back.textContent = '← Volver a playlists';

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
  cover.textContent = '♫';
}

// Información de la playlist
const details = document.createElement('div');
details.className = 'playlist-detail-info';


const addSongsButton = document.createElement('button');
addSongsButton.type = 'button';
addSongsButton.className = 'playlist-add-songs';
addSongsButton.textContent = '＋ Añadir canciones ♡';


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

addButton.textContent = alreadyAdded ? '✓' : '＋';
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
  addButton.textContent = '✓';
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
playPlaylistButton.textContent = '▶ Reproducir ♡';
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
  removeButton.textContent = '×';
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
  back.textContent = '← Volver a álbumes';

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
playAlbumButton.textContent = '▶ Reproducir álbum';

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
removeAlbumButton.textContent = '🗑 Quitar álbum';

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
  restoreButton.textContent = '↩ Restaurar álbumes';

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
    createButton.textContent = '＋ Crear playlist ♡';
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
  playlistCover.textContent = '♫';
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
renameButton.textContent = '✎';
renameButton.title = 'Renombrar playlist';

renameButton.addEventListener('click', event => {
  event.stopPropagation();
  renamePlaylist(playlist.id);
});

const deleteButton = document.createElement('button');
deleteButton.textContent = '×';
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
        cover.textContent = '♫';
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
  playFavoritesButton.textContent = '▶ Reproducir favoritos ♡';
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
  playButton.textContent = 'Ⅱ';
  syncDiscordSong();
});

audio.addEventListener('pause', () => {
  playButton.textContent = '▶';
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

  playButton.textContent = '▶';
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
    document.getElementById('album-cover').textContent = '♫';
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
    remove.textContent = '✕ Quitar';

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
coverButton.textContent = '🖼 Cambiar portada ♡';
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
repeatButton.textContent = '⇥';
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
    repeatButton.textContent = '↪';
    repeatButton.title = 'Sin repetición';
  } else if (repeatMode === 'all') {
    repeatButton.textContent = '🔁';
    repeatButton.title = 'Repetir todo';
  } else {
    repeatButton.textContent = '🔂';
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

    return {
      totalSeconds: Number(saved.totalSeconds) || 0,
      songs: saved.songs && typeof saved.songs === 'object'
        ? saved.songs
        : {}
    };
  } catch (error) {
    console.error('[Estadísticas] Error al leer:', error);
    return { totalSeconds: 0, songs: {} };
  }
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

// Función que usaremos en la futura pestaña
function getMusicStatsSummary() {
  const entries = Object.values(musicStats.songs);

  const topSongs = [...entries]
    .sort((a, b) => b.plays - a.plays)
    .slice(0, 10);

  const artistTotals = {};

  entries.forEach(song => {
    const artist = song.artist || 'Artista desconocido';

    if (!artistTotals[artist]) {
      artistTotals[artist] = {
        artist,
        seconds: 0,
        plays: 0
      };
    }

    artistTotals[artist].seconds += song.seconds;
    artistTotals[artist].plays += song.plays;
  });

  const topArtists = Object.values(artistTotals)
    .sort((a, b) => b.seconds - a.seconds)
    .slice(0, 10);

  return {
    totalSeconds: musicStats.totalSeconds,
    totalPlays: entries.reduce(
      (total, song) => total + song.plays, 0
    ),
    topSongs,
    topArtists
  };
}

/* ==========================================
   CHRISLODY - PANTALLA DE ESTADÍSTICAS
   ========================================== */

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

function createStatCard(symbol, value, label) {
  const card = document.createElement('div');
  card.className = 'stats-card';

  const icon = document.createElement('span');
  icon.className = 'stats-card-icon';
  icon.textContent = symbol;

  const number = document.createElement('strong');
  number.textContent = value;

  const description = document.createElement('small');
  description.textContent = label;

  card.append(icon, number, description);
  return card;
}

function createStatsRanking(title, items, type) {
  const section = document.createElement('section');
  section.className = 'stats-ranking';

  const heading = document.createElement('h3');
  heading.textContent = title;
  section.appendChild(heading);

  if (!items.length) {
    const empty = document.createElement('p');
    empty.className = 'stats-empty';
    empty.textContent = 'Todavía no hay datos para mostrar ♡';
    section.appendChild(empty);
    return section;
  }

  const maximum = Math.max(
    1,
    ...items.map(item =>
      type === 'songs' ? item.plays : item.seconds
    )
  );

  items.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'stats-ranking-row';

    const top = document.createElement('div');
    top.className = 'stats-ranking-top';

    const name = document.createElement('div');
    name.className = 'stats-ranking-name';

    const position = document.createElement('span');
    position.className = 'stats-position';
    position.textContent = String(index + 1).padStart(2, '0');

    const info = document.createElement('div');
    info.className = 'stats-ranking-info';

    const mainText = document.createElement('strong');
    mainText.textContent =
      type === 'songs' ? item.title : item.artist;

    const subtitle = document.createElement('small');
    subtitle.textContent =
      type === 'songs'
        ? item.artist
        : formatListeningTime(item.seconds);

    info.append(mainText, subtitle);
    name.append(position, info);

    const count = document.createElement('span');
    count.className = 'stats-ranking-count';

    if (type === 'songs') {
      count.textContent =
        `${item.plays} ${item.plays === 1 ? 'vez' : 'veces'}`;
    } else {
      count.textContent = `${item.plays} reproducciones`;
    }

    top.append(name, count);

    const track = document.createElement('div');
    track.className = 'stats-progress-track';

    const fill = document.createElement('div');
    fill.className = 'stats-progress-fill';

    const value =
      type === 'songs' ? item.plays : item.seconds;

    fill.style.width = `${(value / maximum) * 100}%`;

    track.appendChild(fill);
    row.append(top, track);
    section.appendChild(row);
  });

  return section;
}

function renderMusicStatistics() {
  const stats = getMusicStatsSummary();

  libraryContent.replaceChildren();
  libraryContent.classList.add('stats-content');

  const header = document.createElement('div');
  header.className = 'stats-header';

  const title = document.createElement('h2');
  title.textContent = 'Estadísticas ♡';

  const subtitle = document.createElement('p');
  subtitle.textContent = 'Meowsica · Tu actividad musical';

  header.append(title, subtitle);

  const cards = document.createElement('div');
  cards.className = 'stats-cards';

  cards.append(
    createStatCard(
      '◷',
      formatListeningTime(stats.totalSeconds),
      'Tiempo escuchado'
    ),
    createStatCard(
      '♫',
      String(stats.totalPlays),
      'Reproducciones'
    )
  );

  const rankings = document.createElement('div');
  rankings.className = 'stats-rankings';

  rankings.append(
    createStatsRanking(
      '♫ Tus canciones más escuchadas',
      stats.topSongs,
      'songs'
    ),
    createStatsRanking(
      '✦ Tus artistas favoritos',
      stats.topArtists,
      'artists'
    )
  );

  libraryContent.append(header, cards, rankings);
}

// Mantener las estadísticas actualizadas mientras
// la pestaña esté abierta.
setInterval(() => {
  if (activeTab === 'stats') {
    renderLibrary({ keepScroll: true });
  }
}, 5000);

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
    cover.textContent = '♫';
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
  play.textContent = '▶';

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
    cover.textContent = '♫';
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
      symbol.textContent = '♫';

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

setupMediaSession();