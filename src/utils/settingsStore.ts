const fs = window.require("fs");
const path = window.require("path");
const remote = window.require("@electron/remote");

function getSettingsFilePath(): string {
  const userData = remote.app.getPath("userData");
  return path.join(userData, "Settings");
}

function readAll(): Record<string, any> {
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

function writeAll(data: Record<string, any>): void {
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

function getByPath(obj: Record<string, any>, keyPath: string): any {
  if (!keyPath) return obj;
  const parts = keyPath.split(".");
  let current: any = obj;
  for (const part of parts) {
    if (current == null || typeof current !== "object" || !(part in current)) {
      return undefined;
    }
    current = current[part];
  }
  return current;
}

function setByPath(obj: Record<string, any>, keyPath: string, value: any): void {
  const parts = keyPath.split(".");
  let current: any = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (current[part] == null || typeof current[part] !== "object") {
      current[part] = {};
    }
    current = current[part];
  }
  current[parts[parts.length - 1]] = value;
}

function deleteByPath(obj: Record<string, any>, keyPath: string): void {
  const parts = keyPath.split(".");
  let current: any = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (current[part] == null || typeof current[part] !== "object") {
      return;
    }
    current = current[part];
  }
  delete current[parts[parts.length - 1]];
}

const settingsStore = {
  getAll(): Record<string, any> {
    return readAll();
  },
  has(keyPath: string): boolean {
    return typeof getByPath(readAll(), keyPath) !== "undefined";
  },
  get(keyPath: string): any {
    return getByPath(readAll(), keyPath);
  },
  set(keyPath: string, value: any): void {
    const data = readAll();
    setByPath(data, keyPath, value);
    writeAll(data);
  },
  delete(keyPath: string): void {
    const data = readAll();
    deleteByPath(data, keyPath);
    writeAll(data);
  },
};

export default settingsStore;
