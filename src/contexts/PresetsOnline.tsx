import { createContext } from "react";

let context: PresetsOnlineContextType = {
  error: false,
  loading: true,
  list: [],
  update() {},
  uploadPreset(preset) {
    return Promise.resolve({} as ApiPreset);
  },
  upvote() {
    return Promise.resolve({} as ApiPreset);
  },
  downvote() {
    return Promise.resolve({} as ApiPreset);
  },
};

const PresetsOnlineContext = createContext(context);
PresetsOnlineContext.displayName = "PresetsOnlineContext";

export default PresetsOnlineContext;
