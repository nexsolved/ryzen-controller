import * as React from "react";
import RyzenControllerAppContext, {
  defaultPreset,
  executeRyzenAdjUsingPreset,
} from "../contexts/RyzenControllerAppContext";
import { CURATED_5800H_PRESETS, buildFullPresetFromOverrides } from "../contexts/Presets5800H";
import PresetListEmpty from "../components/PresetListEmpty";
import PresetLine from "../components/PresetLine";
import SceneTitle from "../components/SceneTitle";
import PresetAutoApplyCards from "../components/PresetAutoApplyCards";
import NotificationContext from "../contexts/NotificationContext";
import { getTranslation } from "../contexts/LocaleContext";

const localPresetTitleText = getTranslation("PresetsScene.localPresetTitle", "Local Presets");
const autoApplyTitleText = getTranslation("PresetsScene.autoApplyTitle", "Auto apply preset");

class PresetsScene extends React.Component<{}, { activePresetName: string }> {
  state = {
    activePresetName: "",
  };

  render() {
    return (
      <RyzenControllerAppContext.Consumer>
        {(ryzenControllerAppContext: RyzenControllerAppContextType) => {
          const presetNames = Object.keys(ryzenControllerAppContext.presets);
          return (
            <div className="uk-container uk-container-expand">
              <SceneTitle title="Perfis Prontos — Lenovo IdeaPad Gaming 3 (Ryzen 5000H)" />
              <div className="uk-grid-small uk-child-width-1-2@s uk-grid-match uk-margin-bottom" uk-grid="">
                {CURATED_5800H_PRESETS.map(profile => {
                  const fullPreset = buildFullPresetFromOverrides(defaultPreset, profile.overrides);
                  const isActive = this.state.activePresetName === profile.name;
                  return (
                    <div key={profile.name}>
                      <div
                        className={`uk-card uk-card-default uk-card-small uk-card-body ${
                          isActive ? "uk-box-shadow-large" : ""
                        }`}
                        style={{
                          borderLeft: `4px solid ${profile.badgeColor}`,
                          borderRadius: "6px",
                        }}
                      >
                        <div className="uk-flex uk-flex-between uk-flex-middle">
                          <h4 className="uk-margin-remove" style={{ fontSize: "15px", fontWeight: 700 }}>
                            {profile.name}
                          </h4>
                          <span
                            className="uk-label"
                            style={{ backgroundColor: profile.badgeColor, fontSize: "11px" }}
                          >
                            {profile.badge}
                          </span>
                        </div>
                        <p className="uk-text-bold uk-text-small uk-margin-small-top uk-margin-remove-bottom">
                          {profile.summary}
                        </p>
                        <p className="uk-text-meta uk-text-small uk-margin-small-top">{profile.details}</p>
                        <div className="uk-flex uk-flex-right uk-margin-small-top">
                          <button
                            className="uk-button uk-button-small uk-button-default uk-margin-small-right"
                            onClick={() => {
                              ryzenControllerAppContext.addPreset(profile.name, fullPreset);
                              ryzenControllerAppContext.updateCurrentSettings(fullPreset);
                              NotificationContext.talk(`Perfil "${profile.name}" carregado nas abas.`);
                            }}
                          >
                            Carregar
                          </button>
                          <button
                            className="uk-button uk-button-small uk-button-primary"
                            onClick={() => {
                              ryzenControllerAppContext.addPreset(profile.name, fullPreset);
                              ryzenControllerAppContext.updateCurrentSettings(fullPreset);
                              executeRyzenAdjUsingPreset(profile.name, fullPreset);
                              this.setState({ activePresetName: profile.name });
                            }}
                          >
                            Aplicar Agora
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <SceneTitle title={localPresetTitleText} />
              {presetNames.length <= 0 ? (
                <PresetListEmpty />
              ) : (
                <ul className="uk-margin uk-list uk-list-large uk-list-striped">
                  {presetNames.map(presetName => {
                    const preset = ryzenControllerAppContext.presets[presetName];
                    return <PresetLine key={`0_${presetName}`} presetName={presetName} preset={preset} />;
                  })}
                </ul>
              )}

              <SceneTitle title={autoApplyTitleText} />
              <PresetAutoApplyCards />
            </div>
          );
        }}
      </RyzenControllerAppContext.Consumer>
    );
  }
}

export default PresetsScene;
