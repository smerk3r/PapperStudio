const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { app, BrowserWindow, Menu, session, shell, dialog } = require('electron');

const APP_ID = 'com.smerk3r.papperstudio';
const APP_FILE = pathToFileURL(path.join(__dirname, '..', 'dist', 'index.html')).href;
const ICON_FILE = path.join(__dirname, '..', 'build', 'icon.ico');
const DEV_SERVER_URL = process.env.PAPPER_DEV_SERVER_URL || '';

let mainWindow;

app.setAppUserModelId(APP_ID);

function isTrustedAppUrl(url) {
  return url === APP_FILE || Boolean(DEV_SERVER_URL && url.startsWith(DEV_SERVER_URL));
}

function configureMediaPermissions() {
  const appSession = session.defaultSession;

  appSession.setPermissionCheckHandler((webContents, permission, requestingOrigin, details) => {
    const currentUrl = webContents?.getURL() || requestingOrigin || '';
    return permission === 'media'
      && details?.mediaType === 'audio'
      && isTrustedAppUrl(currentUrl);
  });

  appSession.setPermissionRequestHandler((webContents, permission, callback, details) => {
    const mediaTypes = details?.mediaTypes || [];
    const allowMicrophone = permission === 'media'
      && mediaTypes.includes('audio')
      && !mediaTypes.includes('video')
      && isTrustedAppUrl(webContents.getURL());

    callback(allowMicrophone);
  });
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    title: 'Papper Studio',
    width: 1480,
    height: 940,
    minWidth: 1000,
    minHeight: 760,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#101116',
    icon: ICON_FILE,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false
    }
  });

  mainWindow.once('ready-to-show', () => mainWindow.show());

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      shell.openExternal(url).catch((error) => {
        dialog.showErrorBox('Could not open link', error.message);
      });
    }
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!isTrustedAppUrl(url)) event.preventDefault();
  });

  mainWindow.webContents.on('render-process-gone', (_event, details) => {
    if (details.reason !== 'clean-exit') {
      dialog.showErrorBox(
        'Papper Studio closed unexpectedly',
        'The application window stopped. Restart Papper Studio to continue.'
      );
    }
  });

  const loadTask = DEV_SERVER_URL
    ? mainWindow.loadURL(DEV_SERVER_URL)
    : mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));

  loadTask.catch((error) => {
    dialog.showErrorBox(
      'Papper Studio could not start',
      'The app files could not be loaded. Reinstall the app or rebuild it.\n\n' + error.message
    );
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  configureMediaPermissions();
  Menu.setApplicationMenu(null);
  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
