import { createContext } from "react";
import { getOptionDefinition, executeRyzenAdj, createRyzenAdjCommandLine } from "./RyzenAdjContext";
import { CURATED_5800H_PRESETS, buildFullPresetFromOverrides } from "./Presets5800H";
import NotificationContext from "./NotificationContext";
import { getTranslation } from "./LocaleContext";
import AppVersion from "./AppVersion";
import electronSettings from "../utils/settingsStore";

const remote = window.require("@electron/remote");
const isDev = !remote.app.isPackaged;
const fileSystem = window.require("fs");
const pathModule = window.require("path");

const reApplyPeriodicallySettingsKey = `${AppVersion.string}.reApplyPeriodically`;
const appContextSettingsKey = `${AppVersion.string}.appContext`;

const invalidPresetText = getTranslation("appContext.invalidPreset", "Unable to apply invalid preset");
const ryzenAdjPathWrongPathText = getTranslation(
  "appContext.ryzenAdjPath.wrongPath",
  "Path to ryzenadj.exe is wrong, please fix it in settings tab."
);

const defaultPreset: RyzenAdjOptionListType = {
  "--slow-time=": { enabled: false, value: getOptionDefinition("--slow-time=").default },
  "--psi0-current=": { enabled: false, value: getOptionDefinition("--psi0-current=").default },
  "--vrm-current=": { enabled: false, value: getOptionDefinition("--vrm-current=").default },
  "--vrmmax-current=": { enabled: false, value: getOptionDefinition("--vrmmax-current=").default },
  "--min-gfxclk=": { enabled: false, value: getOptionDefinition("--min-gfxclk=").default },
  "--max-gfxclk=": { enabled: false, value: getOptionDefinition("--max-gfxclk=").default },
  "--min-fclk-frequency=": { enabled: false, value: getOptionDefinition("--min-fclk-frequency=").default },
  "--max-fclk-frequency=": { enabled: false, value: getOptionDefinition("--max-fclk-frequency=").default },
  "--tctl-temp=": { enabled: false, value: getOptionDefinition("--tctl-temp=").default },
  "--apu-skin-temp=": { enabled: false, value: getOptionDefinition("--apu-skin-temp=").default },
  "--set-coall=": { enabled: false, value: getOptionDefinition("--set-coall=").default },
  "--stapm-limit=": { enabled: false, value: getOptionDefinition("--stapm-limit=").default },
  "--stapm-time=": { enabled: false, value: getOptionDefinition("--stapm-time=").default },
  "--fast-limit=": { enabled: false, value: getOptionDefinition("--fast-limit=").default },
  "--slow-limit=": { enabled: false, value: getOptionDefinition("--slow-limit=").default },
  "--power-saving": { enabled: false, value: getOptionDefinition("--power-saving").default },
  "--max-performance": { enabled: false, value: getOptionDefinition("--max-performance").default },
};

const getDefault5800HPresets = (): RyzenAdjOptionListNamedType => {
  const presets: RyzenAdjOptionListNamedType = {};
  for (const item of CURATED_5800H_PRESETS) {
    presets[item.name] = buildFullPresetFromOverrides(defaultPreset, item.overrides);
  }
  return presets;
};

const mergeWithDefaultPreset = (partial?: PartialRyzenAdjOptionListType): RyzenAdjOptionListType => {
  return {
    ...defaultPreset,
    ...(partial || {}),
  };
};

const getRyzenAdjExecutablePath = function(): string {
  const savedPath: string | undefined = electronSettings.get(appContextSettingsKey)?.settings?.ryzenAdjPath;
  if (savedPath && fileSystem.existsSync(savedPath)) {
    return savedPath;
  }

  const appPath = remote.app.getAppPath();
  const candidates = [
    pathModule.join(appPath.replace("app.asar", "app.asar.unpacked"), "build", "bin", "ryzenadj.exe"),
    pathModule.join(appPath, "build", "bin", "ryzenadj.exe"),
    pathModule.join(appPath, "public", "bin", "ryzenadj.exe"),
  ];

  for (const candidate of candidates) {
    if (fileSystem.existsSync(candidate)) {
      return candidate;
    }
  }

  return isDev
    ? pathModule.join(appPath, "public", "bin", "ryzenadj.exe")
    : pathModule.join(appPath.replace("app.asar", "app.asar.unpacked"), "build", "bin", "ryzenadj.exe");
};

let reApplyTimerId: ReturnType<typeof setInterval> | null = null;

const RyzenControllerSettingsDefinitions: RyzenControllerSettingDefinitionList = {
  autoStartOnBoot: {
    displayTitle: false,
    name: getTranslation("appContext.autoStartOnBoot.name", "Auto start on boot"),
    type: "boolean",
    default: false,
    short_description: getTranslation(
      "appContext.autoStartOnBoot.shortDesc",
      "Launch Ryzen Controller on computer start."
    ),
    compatibility: {
      linux: false,
      win32: true,
    },
    apply(toBeEnabled) {
      const platform: "win32" | "linux" = window.require("os").platform();
      const AutoLaunch = window.require("auto-launch");
      const autoLaunch = new AutoLaunch({
        name: "Ryzen Controller",
      });

      return new Promise((res, rej) => {
        if (platform === "linux") {
          return autoLaunch.isEnabled().then((isEnabled: boolean) => {
            try {
              if (isEnabled) autoLaunch.disable();
              if (toBeEnabled) autoLaunch.enable();
              res(true);
            } catch (error) {
              rej(error);
            }
          });
        } else if (platform === "win32") {
          autoLaunch.isEnabled().then((isEnabled: boolean) => {
            try {
              if (isEnabled) autoLaunch.disable();
            } catch (error) {
              console.log(error);
            }
          });

          const appPath = remote.app.getAppPath().replace("app.asar", "app.asar.unpacked");
          const autostartVBS = pathModule.join(appPath, "build", "bin", "Ryzen Controller Autostart.vbs");

          try {
            remote.app.setLoginItemSettings({
              openAtLogin: !!toBeEnabled,
              path: fileSystem.existsSync(autostartVBS) ? autostartVBS : remote.app.getPath("exe"),
            });
          } catch (error) {
            console.error(error);
            rej(error);
            return;
          }
          res(true);
        }
      });
    },
  },
  minimizeOnLaunch: {
    displayTitle: false,
    name: getTranslation("appContext.minimizeOnLaunch.name", "Minimize on launch"),
    type: "boolean",
    default: false,
    short_description: getTranslation("appContext.minimizeOnLaunch.shortDesc", "Launch Ryzen Controller minimized."),
    compatibility: {
      linux: true,
      win32: true,
    },
    apply() {
      return Promise.resolve(true);
    },
  },
  minimizeToTray: {
    displayTitle: false,
    name: getTranslation("appContext.minimizeToTray.name", "Minimize to tray"),
    type: "boolean",
    default: true,
    short_description: getTranslation(
      "appContext.minimizeToTray.shortDesc",
      "Minimize Ryzen Controller to tray instead of taskbar."
    ),
    compatibility: {
      linux: true,
      win32: true,
    },
    apply() {
      return Promise.resolve(true);
    },
  },
  reApplyPeriodically: {
    displayTitle: true,
    name: getTranslation("appContext.reApplyPeriodically.name", "Re-apply periodically"),
    type: "range",
    default: 60,
    short_description: getTranslation(
      "appContext.reApplyPeriodically.shortDesc",
      "Allow you to re-apply RyzenAdj settings periodically (every X seconds)."
    ),
    description: getTranslation(
      "appContext.reApplyPeriodically.desc",
      "On some laptops, the bios sometimes reset what RyzenAdj is trying to do. You can use this to apply the settings periodically."
    ),
    compatibility: {
      linux: true,
      win32: true,
    },
    apply(seconds) {
      const parsedInt = parseInt(String(seconds), 10);
      const parsedMs = !Number.isNaN(parsedInt) && parsedInt > 0 ? parsedInt * 1000 : 0;

      return new Promise((resolve, reject) => {
        try {
          if (reApplyTimerId) {
            clearInterval(reApplyTimerId);
            reApplyTimerId = null;
          }
          electronSettings.set(reApplyPeriodicallySettingsKey, false);

          if (parsedMs <= 0) {
            resolve(false);
            return;
          }

          reApplyTimerId = setInterval(() => {
            const preset = electronSettings.get(appContextSettingsKey)?.currentSettings;
            if (!preset || !isPresetValid(preset)) {
              return;
            }
            const cmd = createRyzenAdjCommandLine(preset);
            if (cmd.length > 0) {
              executeRyzenAdj(cmd, false);
            }
          }, parsedMs);
          electronSettings.set(reApplyPeriodicallySettingsKey, true);
          resolve(true);
        } catch (error) {
          reject(error);
        }
      });
    },
  },
  statusUpdateInterval: {
    displayTitle: true,
    name: getTranslation("appContext.statusUpdateInterval.name", "Status Update Interval"),
    type: "range",
    default: 2000,
    short_description: getTranslation(
      "appContext.statusUpdateInterval.shortDesc",
      "Define how often the status page shall update (in milliseconds)"
    ),
    description: getTranslation(
      "appContext.statusUpdateInterval.desc",
      "The default value is 2000ms. The minimum value is 500ms"
    ),
    compatibility: {
      linux: true,
      win32: true,
    },
    apply(ms) {
      const parsed = parseInt(String(ms), 10);
      if (Number.isNaN(parsed)) {
        return Promise.reject("ERROR: Value must be of number type.");
      }
      return Promise.resolve(true);
    },
  },
  ryzenAdjPath: {
    displayTitle: true,
    name: getTranslation("appContext.ryzenAdjPath.name", "RyzenAdj path"),
    type: "path",
    default: "",
    short_description: getTranslation("appContext.ryzenAdjPath.shortDesc", "The full path to ryzenadj binary."),
    compatibility: {
      linux: true,
      win32: true,
    },
    apply(customPath) {
      return new Promise((resolve, reject) => {
        const targetPath = customPath ? String(customPath) : getRyzenAdjExecutablePath();
        if (!fileSystem.existsSync(targetPath)) {
          reject(ryzenAdjPathWrongPathText);
          return;
        }
        resolve(true);
      });
    },
  },
  onLaptopPluggedIn: {
    displayTitle: false,
    name: "",
    type: "path",
    default: false,
    short_description: "",
    compatibility: { linux: false, win32: false },
    apply() {
      return Promise.resolve(true);
    },
  },
  onLaptopPluggedOut: {
    displayTitle: false,
    name: "",
    type: "path",
    default: false,
    short_description: "",
    compatibility: { linux: false, win32: false },
    apply() {
      return Promise.resolve(true);
    },
  },
  onRCStart: {
    displayTitle: false,
    name: "",
    type: "path",
    default: false,
    short_description: "",
    compatibility: { linux: false, win32: false },
    apply() {
      return Promise.resolve(true);
    },
  },
  onSessionResume: {
    displayTitle: false,
    name: "",
    type: "path",
    default: false,
    short_description: "",
    compatibility: { linux: false, win32: false },
    apply() {
      return Promise.resolve(true);
    },
  },
};

const getSettingDefinition = function(
  name: keyof RyzenControllerSettingDefinitionList
): RyzenControllerSettingDefinition | false {
  if (Object.prototype.hasOwnProperty.call(RyzenControllerSettingsDefinitions, name)) {
    return RyzenControllerSettingsDefinitions[name];
  }
  return false;
};

const seeded5800HPresets = getDefault5800HPresets();
const defaultInitialPreset = seeded5800HPresets[CURATED_5800H_PRESETS[0].name];

const defaultRyzenControllerAppContext: RyzenControllerAppContextType = {
  latestSettings: defaultInitialPreset,
  currentSettings: defaultInitialPreset,
  presets: seeded5800HPresets,
  settings: {
    autoStartOnBoot: false,
    minimizeOnLaunch: false,
    minimizeToTray: true,
    reApplyPeriodically: 60,
    statusUpdateInterval: 2000,
    ryzenAdjPath: "",
    onLaptopPluggedIn: CURATED_5800H_PRESETS[1].name,
    onLaptopPluggedOut: CURATED_5800H_PRESETS[3].name,
    onRCStart: CURATED_5800H_PRESETS[0].name,
    onSessionResume: false,
  },
  updateLatestSettings() {},
  updateCurrentSettings() {},
  addPreset() {},
  removePreset() {},
  updateSettings() {},
};

const isPresetValid = function(preset: PartialRyzenAdjOptionListType): boolean {
  try {
    for (const key in preset) {
      if (!Object.prototype.hasOwnProperty.call(preset, key)) continue;
      const arg = key as RyzenAdjArguments;
      const def = getOptionDefinition(arg);
      if (!Object.prototype.hasOwnProperty.call(defaultPreset, arg) || !def) {
        throw new Error(`ERROR: key "${arg}" in preset does not exist in defaultPreset.`);
      } else {
        const rawVal = preset[arg]?.value;
        const value = typeof rawVal === "number" ? rawVal : def.default;
        if (def.min > value || value > def.max) {
          throw new Error(`ERROR: "${arg}" with value ${value} is out of bound (${def.min} - ${def.max}) in preset.`);
        }
      }
    }
  } catch (error) {
    console.error(error);
    return false;
  }
  return true;
};

const loadedContext = electronSettings.get(appContextSettingsKey);
let context: RyzenControllerAppContextType = defaultRyzenControllerAppContext;
if (loadedContext) {
  const mergedPresets: RyzenAdjOptionListNamedType = {
    ...seeded5800HPresets,
  };
  if (loadedContext.presets) {
    for (const name of Object.keys(loadedContext.presets)) {
      mergedPresets[name] = mergeWithDefaultPreset(loadedContext.presets[name]);
    }
  }
  context = {
    ...defaultRyzenControllerAppContext,
    ...loadedContext,
    latestSettings: mergeWithDefaultPreset(loadedContext.latestSettings),
    currentSettings: mergeWithDefaultPreset(loadedContext.currentSettings),
    presets: mergedPresets,
    settings: {
      ...defaultRyzenControllerAppContext.settings,
      ...(loadedContext.settings || {}),
    },
  };
}

const RyzenControllerAppContext = createContext<RyzenControllerAppContextType>(context);
RyzenControllerAppContext.displayName = "RyzenControllerAppContext";

const persistentSave = function(ctx: RyzenControllerAppContextType) {
  const savedContext = {
    latestSettings: ctx.latestSettings,
    currentSettings: ctx.currentSettings,
    presets: ctx.presets,
    settings: ctx.settings,
  };
  electronSettings.set(appContextSettingsKey, savedContext);
  try {
    const { ipcRenderer } = window.require("electron");
    ipcRenderer.send("update-tray-presets", Object.keys(ctx.presets || {}));
  } catch (e) {
    // ignore outside electron
  }
};

const executeRyzenAdjUsingPreset = function(presetName: string, presetOverride?: RyzenAdjOptionListType): boolean {
  const presets = electronSettings.get(appContextSettingsKey)?.presets || context.presets;
  const targetPreset = presetOverride || (presets && presets[presetName]);
  if (!targetPreset) {
    return false;
  }
  const normalized = mergeWithDefaultPreset(targetPreset);
  if (!isPresetValid(normalized)) {
    NotificationContext.warning(invalidPresetText);
    return false;
  }
  executeRyzenAdj(createRyzenAdjCommandLine(normalized));
  return true;
};

const checkIfNewerReleaseExist = function(): void {
  // Disabled legacy GitLab update check for custom 5800H edition.
};

export default RyzenControllerAppContext;
export {
  context as defaultRyzenControllerAppContext,
  defaultPreset,
  getDefault5800HPresets,
  persistentSave,
  RyzenControllerSettingsDefinitions,
  getSettingDefinition,
  getRyzenAdjExecutablePath,
  executeRyzenAdjUsingPreset,
  checkIfNewerReleaseExist as checkNewVersion,
  isPresetValid,
  appContextSettingsKey,
};
