const { app, BrowserWindow, Menu } = require('electron');

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const widgetWindow = new BrowserWindow({
    width: 300,
    height: 350,
    resizable: false,
    alwaysOnTop: true,
    frame: false,
    backgroundColor: '#0b1d45',
    webPreferences: { contextIsolation: true }
  });
  widgetWindow.loadFile('index.html');
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
