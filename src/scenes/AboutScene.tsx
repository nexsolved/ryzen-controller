import * as React from "react";
import SceneTitle from "../components/SceneTitle";
import NotificationContext from "../contexts/NotificationContext";
import {
  CURRENT_APP_VERSION,
  GITHUB_REPO_URL,
  GITHUB_RELEASES_URL,
  checkForGithubUpdate,
  UpdateCheckResult,
} from "../utils/updater";

function openExternal(url: string) {
  window.require("@electron/remote").shell.openExternal(url);
}

type AboutSceneState = {
  checking: boolean;
  updateResult: UpdateCheckResult | null;
};

class AboutScene extends React.Component<{}, AboutSceneState> {
  state: AboutSceneState = {
    checking: false,
    updateResult: null,
  };

  handleCheckUpdate = async () => {
    this.setState({ checking: true });
    const result = await checkForGithubUpdate();
    this.setState({ checking: false, updateResult: result });

    if (result.error) {
      NotificationContext.warning("Não foi possível verificar atualizações agora. Verifique sua conexão.");
    } else if (result.hasUpdate) {
      NotificationContext.success(`Nova versão disponível: ${result.latestVersion}!`);
    } else {
      NotificationContext.talk(`Você já está na versão mais recente (v${result.currentVersion}).`);
    }
  };

  render() {
    const { checking, updateResult } = this.state;

    return (
      <div className="uk-container uk-container-expand uk-padding-small">
        <SceneTitle title="Sobre esta Edição" />

        <div className="uk-card uk-card-default uk-card-small uk-card-body uk-margin-bottom" style={{ borderLeft: "4px solid #1e87f0", borderRadius: "6px" }}>
          <h3 className="uk-card-title uk-margin-small-bottom">
            Ryzen Controller — Lenovo IdeaPad Gaming 3 Edition (v{CURRENT_APP_VERSION})
          </h3>
          <p className="uk-margin-small-top">
            O projeto original <strong>Ryzen Controller</strong> foi descontinuado em 2021 pela equipe original.
            Esta edição foi modernizada, traduzida para <strong>Português (Brasil)</strong> e calibrada por{" "}
            <strong>gvbrielsv (@nexsolved)</strong> especialmente para notebooks{" "}
            <strong>Lenovo IdeaPad Gaming 3 15ACH6</strong> com processadores{" "}
            <strong>AMD Ryzen 5 5600H / Ryzen 7 5800H</strong> (e compatível com outros notebooks Ryzen 5000H).
          </p>
          <p className="uk-margin-remove-bottom">
            <strong>Principais melhorias desta edição:</strong>
          </p>
          <ul className="uk-list uk-list-bullet uk-margin-small-top uk-text-small">
            <li>Interface 100% em Português (PT-BR) com explicações simples logo abaixo de cada controle.</li>
            <li>4 perfis calibrados para o sistema térmico do IdeaPad Gaming 3 (Frio, Jogos Equilibrado, Performance Máxima e Silencioso/Bateria).</li>
            <li>Botão <strong>X</strong> minimiza para a bandeja do Windows (só fecha pelo botão direito na bandeja → <em>Sair / Fechar</em>).</li>
            <li>Troca rápida de perfis direto pelo ícone da bandeja do sistema.</li>
            <li>Atualizado para Electron 33 + Vite 6 + <strong>RyzenAdj v0.16.0</strong> estável (com permissão de Administrador nativa).</li>
          </ul>
        </div>

        <div className="uk-grid-small uk-child-width-1-2@s uk-grid-match" uk-grid="">
          <div>
            <div className="uk-card uk-card-default uk-card-small uk-card-body" style={{ borderRadius: "6px" }}>
              <h4 className="uk-card-title" style={{ fontSize: "16px" }}>Atualizações</h4>
              <p className="uk-text-small">
                Versão instalada: <span className="uk-label">v{CURRENT_APP_VERSION}</span>
              </p>

              {updateResult && updateResult.hasUpdate ? (
                <div className="uk-alert-success uk-padding-small uk-margin-small-bottom" style={{ borderRadius: "4px" }}>
                  <strong>Nova versão disponível: {updateResult.latestVersion}!</strong>
                  <div className="uk-margin-small-top">
                    <button
                      className="uk-button uk-button-primary uk-button-small"
                      onClick={() => openExternal(updateResult.releaseUrl)}
                    >
                      Baixar Atualização no GitHub
                    </button>
                  </div>
                </div>
              ) : updateResult && !updateResult.error ? (
                <p className="uk-text-success uk-text-small">
                  Você já está usando a versão mais recente!
                </p>
              ) : null}

              <div className="uk-flex uk-flex-wrap" style={{ gap: "8px" }}>
                <button
                  className="uk-button uk-button-primary uk-button-small"
                  disabled={checking}
                  onClick={this.handleCheckUpdate}
                >
                  {checking ? "Verificando..." : "Verificar Atualizações"}
                </button>
                <button
                  className="uk-button uk-button-default uk-button-small"
                  onClick={() => openExternal(GITHUB_RELEASES_URL)}
                >
                  Abrir Releases
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="uk-card uk-card-default uk-card-small uk-card-body" style={{ borderRadius: "6px" }}>
              <h4 className="uk-card-title" style={{ fontSize: "16px" }}>Créditos &amp; Licenças</h4>
              <p className="uk-text-small uk-margin-small-bottom">
                Este projeto é open-source e respeita todos os créditos dos projetos originais:
              </p>
              <ul className="uk-list uk-list-divider uk-text-small uk-margin-remove-bottom">
                <li>
                  <strong>Esta edição (IdeaPad Gaming 3):</strong>{" "}
                  <a href={GITHUB_REPO_URL} onClick={e => { e.preventDefault(); openExternal(GITHUB_REPO_URL); }}>
                    github.com/nexsolved/ryzen-controller-ideapad-gaming-3
                  </a>
                </li>
                <li>
                  <strong>Projeto original (descontinuado):</strong>{" "}
                  <a
                    href="https://gitlab.com/ryzen-controller-team/ryzen-controller"
                    onClick={e => {
                      e.preventDefault();
                      openExternal("https://gitlab.com/ryzen-controller-team/ryzen-controller");
                    }}
                  >
                    Ryzen Controller Team (CC0-1.0)
                  </a>
                </li>
                <li>
                  <strong>Controle SMU / Backend:</strong>{" "}
                  <a
                    href="https://github.com/FlyGoat/RyzenAdj"
                    onClick={e => {
                      e.preventDefault();
                      openExternal("https://github.com/FlyGoat/RyzenAdj");
                    }}
                  >
                    FlyGoat/RyzenAdj (LGPL)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default AboutScene;
