const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('chrislody', {
  selectMusicFolder: () =>
    ipcRenderer.invoke('select-music-folder'),

  selectMusicFiles: () =>
    ipcRenderer.invoke('select-music-files'),

  getMusicLibrary: (folder) =>
    ipcRenderer.invoke('get-music-library', folder),

  getSavedMusicFolders: () =>
    ipcRenderer.invoke('get-saved-music-folders'),

  getSavedMusicFiles: () =>
    ipcRenderer.invoke('get-saved-music-files'),

  removeMusicFolder: (folder) =>
    ipcRenderer.invoke('remove-music-folder', folder),

  minimizeWindow: () =>
    ipcRenderer.send('window-minimize'),

  maximizeWindow: () =>
    ipcRenderer.send('window-maximize'),

  closeWindow: () =>
    ipcRenderer.send('window-close'),

  saveWrappedImage: (rect) =>
    ipcRenderer.invoke('save-wrapped-image', rect),

  updateDiscordSong: (song) =>
    ipcRenderer.send('discord-update-song', song)
});