import * as React from "react";
import * as ReactDOM from "react-dom";
import UIkit from "uikit";
import Icons from "uikit/dist/js/uikit-icons";
import "./index.scss";
import App from "./App";

UIkit.use(Icons);

const rootEl = document.getElementById("root");
ReactDOM.render(<App />, rootEl);
