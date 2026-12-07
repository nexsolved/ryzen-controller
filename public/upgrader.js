const electronSettings = require("./settingsStore");
const electron = require("electron");
const isDev = require("electron-is-dev");

const app = electron.app;
const app_version_as_string = app.getVersion().replace(/\./g, "_") + (isDev ? "-dev" : "");

function storageHaveCurrentVersion() {
  return electronSettings.has(app_version_as_string);
}

function getAllAvailableVersion() {
  const keys = Object.keys(electronSettings.getAll());
  const versionAsRegex = isDev ? /^\d*_\d*_\d*(-dev)$/ : /^\d*_\d*_\d*$/;
  const validKeys = keys.filter(val => versionAsRegex.test(val));
  if (!validKeys.includes(app_version_as_string)) {
    validKeys.push(app_version_as_string);
  }
  validKeys.sort((a, b) => a.localeCompare(b));
  return validKeys;
}

function storageHasPreviousVersion() {
  const validKeys = getAllAvailableVersion();
  return validKeys.indexOf(app_version_as_string) > 0;
}

function getPreviousVersion() {
  const validKeys = getAllAvailableVersion();
  const index = validKeys.indexOf(app_version_as_string);
  return validKeys[index - 1];
}

function from_any_copyStorage(previousVersion) {
  electronSettings.set(`${app_version_as_string}`, electronSettings.get(previousVersion));
}

function upgradeFromPreviousVersion() {
  if (isDev) console.log("Upgrading storage...");
  const previousVersion = getPreviousVersion();
  if (previousVersion) {
    from_any_copyStorage(previousVersion);
  }
}

const upgrader = () => {
  if (storageHaveCurrentVersion()) {
    return;
  }
  if (!storageHasPreviousVersion()) {
    return;
  }
  upgradeFromPreviousVersion();
};

module.exports = upgrader;
