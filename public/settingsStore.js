const fs = require("fs");
const path = require("path");
const electron = require("electron");

function getSettingsFilePath() {
  const app = electron.app || (electron.remote && electron.remote.app);
  const userData = app
    ? app.getPath("userData")
    : path.join(process.env.APPDATA || process.env.HOME || ".", "ryzen-controller");
  return path.join(userData, "Settings");
}

function readAll() {
  const filePath = getSettingsFilePath();
  try {
    if (!fs.existsSync(filePath)) {
      return {};
    }
    const raw = fs.readFileSync(filePath, "utf8");
    if (!raw || !raw.trim()) {
      return {};
    }
    return JSON.parse(raw);
  } catch (err) {
    console.warn("settingsStore readAll error:", err);
    return {};
  }
}

function writeAll(data) {
  const filePath = getSettingsFilePath();
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(data), "utf8");
  } catch (err) {
    console.warn("settingsStore writeAll error:", err);
  }
}

function getByPath(obj, keyPath) {
  if (!keyPath) return obj;
  const parts = keyPath.split(".");
  let current = obj;
  for (const part of parts) {
    if (current == null || typeof current !== "object" || !(part in current)) {
      return undefined;
    }
    current = current[part];
  }
  return current;
}

function setByPath(obj, keyPath, value) {
  const parts = keyPath.split(".");
  let current = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (current[part] == null || typeof current[part] !== "object") {
      current[part] = {};
    }
    current = current[part];
  }
  current[parts[parts.length - 1]] = value;
}

function deleteByPath(obj, keyPath) {
  const parts = keyPath.split(".");
  let current = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (current[part] == null || typeof current[part] !== "object") {
      return;
    }
    current = current[part];
  }
  delete current[parts[parts.length - 1]];
}

module.exports = {
  getAll() {
    return readAll();
  },
  has(keyPath) {
    return typeof getByPath(readAll(), keyPath) !== "undefined";
  },
  get(keyPath) {
    return getByPath(readAll(), keyPath);
  },
  set(keyPath, value) {
    const data = readAll();
    setByPath(data, keyPath, value);
    writeAll(data);
  },
  delete(keyPath) {
    const data = readAll();
    deleteByPath(data, keyPath);
    writeAll(data);
  },
};
