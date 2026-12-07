const electron = require("electron");
const path = require("path");
const os = require("os");
const { execFileSync, spawn } = require("child_process");
const isDev = require("electron-is-dev");
const remoteMain = require("@electron/remote/main");
const electronSettings = require("./settingsStore");
const upgrader = require("./upgrader.js");

const { app, BrowserWindow, Tray, Menu, ipcMain } = electron;

// No Windows, garante que o Ryzen Controller sempre rode como Administrador
// (necessario para o RyzenAdj / WinRing0x64 aplicar limites na CPU)
if (os.platform() === "win32" && !process.argv.includes("--no-elevate")) {
  let isAdmin = false;
  try {
    execFileSync("net", ["session"], { stdio: "ignore", windowsHide: true });
    isAdmin = true;
  } catch (e) {
    isAdmin = false;
  }

  if (!isAdmin && app.isPackaged) {
    try {
      // Se for build portatil (NSIS), reabre o .exe portatil original (nao o temp que sera apagado)
      const targetExe = (process.env.PORTABLE_EXECUTABLE_FILE || process.execPath).replace(/'/g, "''");
      spawn(
        "powershell.exe",
        [
          "-NoProfile",
          "-WindowStyle",
          "Hidden",
          "-Command",
          `Start-Process -FilePath '${targetExe}' -Verb RunAs`,
        ],
        { detached: true, stdio: "ignore", windowsHide: true }
      ).unref();
    } catch (e) {
      // fallback: continua se UAC falhar
    }
    app.exit(0);
  }
}

remoteMain.initialize();

const app_version_as_string = app.getVersion().replace(/\./g, "_") + (isDev ? "-dev" : "");

let mainWindow;
let tray;

const currentSettings = () => {
  const localStorage = electronSettings.get(`${app_version_as_string}.appContext.settings`);
  if (localStorage) {
    return localStorage;
  }
  return false;
};

const buildTrayMenu = (presetNames = []) => {
  const presetItems =
    presetNames.length > 0
      ? [
          { label: "Perfis Rápidos (IdeaPad Gaming 3)", enabled: false },
          ...presetNames.map(name => ({
            label: `Aplicar: ${name}`,
            click: () => {
              if (mainWindow && !mainWindow.isDestroyed()) {
                mainWindow.webContents.send("apply-preset-from-tray", name);
              }
            },
          })),
          { type: "separator" },
        ]
      : [];

  return Menu.buildFromTemplate([
    ...presetItems,
    {
      label: "Abrir Ryzen Controller",
      click: () => {
        if (mainWindow) {
          mainWindow.show();
          mainWindow.focus();
        }
      },
    },
    {
      label: "Sair / Fechar",
      click: () => {
        app.isQuiting = true;
        app.quit();
      },
    },
  ]);
};

const createWindow = () => {
  upgrader();

  const isWin = os.platform() === "win32";
  const appIcon = path.join(__dirname, "icons", isWin ? "app.ico" : "256x256.png");
  const trayIcon = path.join(__dirname, "icons", isWin ? "tray.ico" : "128x128.png");

  const launchedMinimized = process.argv.includes("--minimized");
  const showOnStart = !(launchedMinimized && currentSettings() && currentSettings().minimizeOnLaunch === true);
  const savedTheme = electronSettings.get(`${app_version_as_string}.lightMode`) || "light";
  const initialBg = savedTheme === "dark" ? "#222222" : "#ffffff";

  mainWindow = new BrowserWindow({
    width: 980,
    height: 740,
    minWidth: 820,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      sandbox: false,
    },
    icon: appIcon,
    show: false,
    backgroundColor: initialBg,
  });

  remoteMain.enable(mainWindow.webContents);

  mainWindow.once("ready-to-show", () => {
    if (showOnStart && mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.show();
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadURL(
    isDev ? "http://localhost:5173" : `file://${path.join(__dirname, "../build/index.html")}`
  );

  const savedPresets = electronSettings.get(`${app_version_as_string}.appContext.presets`) || {};
  tray = new Tray(trayIcon);
  tray.setToolTip("Ryzen Controller — 5800H Edition");
  tray.setContextMenu(buildTrayMenu(Object.keys(savedPresets)));
  tray.setIgnoreDoubleClickEvents(true);
  tray.on("click", () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    }
  });

  ipcMain.on("update-tray-presets", (_event, presetNames) => {
    if (tray && Array.isArray(presetNames)) {
      tray.setContextMenu(buildTrayMenu(presetNames));
    }
  });

  mainWindow.on("minimize", event => {
    event.preventDefault();
    mainWindow.hide();
  });

  mainWindow.on("close", event => {
    if (!app.isQuiting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  app.getWindow = () => mainWindow;
};

const isPrimaryInstance = app.requestSingleInstanceLock();
if (!isPrimaryInstance) {
  app.quit();
}

app.on("second-instance", () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  }
});

app.on("ready", createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (mainWindow === null) {
    createWindow();
  }
});
