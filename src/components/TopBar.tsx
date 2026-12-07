import * as React from "react";
import UIkit from "uikit";
import logo from "../assets/icon.png";
import Badge from "./Badge";
import LightModeContext from "../contexts/LightModeContext";
import SysInfoContext from "../contexts/SysInfoContext";
import NotificationContext from "../contexts/NotificationContext";
import {
  CURRENT_APP_VERSION,
  GITHUB_RELEASES_URL,
  checkForGithubUpdate,
  UpdateCheckResult,
} from "../utils/updater";

function TopBar() {
  const [updateInfo, setUpdateInfo] = React.useState<UpdateCheckResult | null>(null);

  React.useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      checkForGithubUpdate().then(res => {
        if (!active) return;
        if (res.hasUpdate) {
          setUpdateInfo(res);
          NotificationContext.success(
            `Nova versão disponível (${res.latestVersion})! Clique no botão verde no topo para baixar.`,
            "github_update"
          );
        }
      });
    }, 1500);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  return (
    <header className="app-header">
      <div
        style={{
          width: "96px",
          height: "96px",
          display: "inline-block",
        }}
      >
        <img src={logo} alt="Ryzen Controller" style={{ padding: "10px" }} />
      </div>
      <SysInfoContext.Consumer>
        {sysinfo => {
          const cpuLabel =
            sysinfo.cpu && sysinfo.cpu.brand
              ? `${sysinfo.cpu.brand.replace(/with Radeon Graphics/i, "").trim()} • IdeaPad Gaming 3`
              : "IdeaPad Gaming 3 • Ryzen 5000H";
          return (
            <Badge className="uk-margin-left badge" value={cpuLabel} onClick={() => {}} background="#1e87f0" />
          );
        }}
      </SysInfoContext.Consumer>
      <Badge
        className="uk-margin-left badge"
        value={`v${CURRENT_APP_VERSION}`}
        onClick={openExternal(GITHUB_RELEASES_URL)}
        background="#EE0000"
      />
      {updateInfo && updateInfo.hasUpdate ? (
        <Badge
          className="uk-margin-left badge"
          value={`⬆️ Atualização ${updateInfo.latestVersion}`}
          onClick={openExternal(updateInfo.releaseUrl)}
          background="#32d296"
        />
      ) : null}
      <LightModeContext.Consumer>
        {mode => (
          <Badge
            className="uk-margin-left badge"
            value={mode.mode === "dark" ? "🌙 Escuro" : "☀️ Claro"}
            onClick={mode.switch}
            background="#888888"
          />
        )}
      </LightModeContext.Consumer>
      <Badge
        className="uk-margin-left badge"
        value="🌐 Idioma"
        onClick={() => {
          UIkit.modal(document.getElementById("locale-selector-modal")!).show();
        }}
        background="#888888"
      />
    </header>
  );
}

function openExternal(url: string) {
  return function openExternalNow() {
    window.require("@electron/remote").shell.openExternal(url);
  };
}

export default TopBar;
