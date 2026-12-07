import * as React from "react";
import RyzenControllerAppContext from "../contexts/RyzenControllerAppContext";

type RyzenAdjOptionLabelProps = {
  option: RyzenAdjOptionDefinition;
};

type RyzenAdjOptionLabelState = {
  enabled: boolean;
};

class RyzenAdjOptionLabel extends React.PureComponent<RyzenAdjOptionLabelProps, RyzenAdjOptionLabelState> {
  state = {
    enabled: false,
  };

  isEnabled(ryzenControllerAppContext: RyzenControllerAppContextType): boolean {
    const isEnabled: boolean =
      ryzenControllerAppContext.currentSettings[this.props.option.ryzenadj_arg]?.enabled || false;
    if (this.state.enabled !== isEnabled) {
      this.setState({
        enabled: isEnabled,
      });
    }
    return isEnabled;
  }

  render() {
    return (
      <RyzenControllerAppContext.Consumer>
        {ryzenControllerAppContext => (
          <div className="uk-grid-small form-label" uk-grid="">
            <div className="uk-width-1-1">
              <h2 className="uk-flex uk-flex-middle uk-margin-remove-bottom">
                <label className="uk-pointer">
                  <input
                    className="uk-margin-right uk-checkbox"
                    type="checkbox"
                    checked={this.isEnabled(ryzenControllerAppContext)}
                    onChange={this.handleChange(ryzenControllerAppContext).bind(this)}
                  />
                  {this.props.option.label}
                </label>
                <span
                  uk-icon="info"
                  className="uk-margin-left"
                  uk-tooltip={`title: ${this.props.option.description}`}
                />
              </h2>
              <p
                className="uk-text-meta uk-margin-remove-top uk-margin-small-bottom"
                style={{ marginLeft: "36px", fontSize: "12.5px", lineHeight: 1.4 }}
              >
                {this.props.option.description}
              </p>
            </div>
          </div>
        )}
      </RyzenControllerAppContext.Consumer>
    );
  }

  handleChange(ryzenControllerAppContext: RyzenControllerAppContextType): Function {
    return (event: React.ChangeEvent<HTMLInputElement>): void => {
      this.setState({
        enabled: event.target.checked,
      });
      const currentEntry = ryzenControllerAppContext.currentSettings[this.props.option.ryzenadj_arg];
      const newCurrentSettings: PartialRyzenAdjOptionListType = {
        [this.props.option.ryzenadj_arg]: {
          enabled: event.target.checked,
          value: typeof currentEntry?.value === "number" ? currentEntry.value : this.props.option.default,
        },
      };
      ryzenControllerAppContext.updateCurrentSettings(newCurrentSettings);
    };
  }
}

export default RyzenAdjOptionLabel;
