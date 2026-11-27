const { app, BrowserWindow, Menu } = require('electron');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
Menu.setApplicationMenu(null);
function create() {
  const w = new BrowserWindow({
    width: 1280, height: 800, fullscreen: true, backgroundColor: '#000000',
    autoHideMenuBar: true, title: 'SID INVADERS'
  });
  w.loadFile('index.html');
  w.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11') w.setFullScreen(!w.isFullScreen());
    if (i.key === 'F4' && i.alt) app.quit();
    if (i.key.toLowerCase() === 'q' && i.control) app.quit();
  });
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
