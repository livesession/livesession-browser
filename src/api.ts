import {
  ConsoleLogLevel,
  ContextHeaderCallback,
  IdentifyData,
  Options,
  PageViewIDCallback,
  Params,
  SessionIDCallback,
} from "./api.types";

const apiCall = (name: string, ...args: any) => {
  return window.__ls(name, ...args);
};

export interface apiConfig {
  init: (trackID: string, options?: Options | null) => void;
  getSessionURL: (callback?: void) => void;
  getSessionID: (callback: SessionIDCallback) => void;
  getPageViewID: (callback: PageViewIDCallback) => void;
  getContextHeader: (callback: ContextHeaderCallback) => void;
  identify: (data?: IdentifyData) => void;
  company: (id: string, params?: Params) => void;
  invalidateSession: () => void;
  newPageView: (options?: object) => void;
  setOptions: (options?: Options) => void;
  setCustomParams: (data?: object) => void;
  off: () => void;
  optOut: () => void;
  debug: () => void;
  track: (eventName: string, properties?: object) => void;
  log: (logLevel: ConsoleLogLevel, ...rest: any) => void;
}

const api: apiConfig = {
  init: (trackID: string, options?: Options | null) => apiCall("init", trackID, options),
  getSessionURL: (callback?: void) => apiCall("getSessionURL", callback),
  getSessionID: (callback: SessionIDCallback) => apiCall("getSessionID", callback),
  getPageViewID: (callback: PageViewIDCallback) => apiCall("getPageViewID", callback),
  getContextHeader: (callback: ContextHeaderCallback) => apiCall("getContextHeader", callback),
  identify: (data?: IdentifyData) => apiCall("identify", data),
  company: (id: string, params?: Params) => apiCall("company", id, params),
  invalidateSession: () => apiCall("invalidateSession"),
  newPageView: (options?: object) => apiCall("newPageView", options),
  setOptions: (options?: Options) => apiCall("setOptions", options),
  setCustomParams: (data?: object) => apiCall("setCustomParams", data),
  off: () => apiCall("off"),
  optOut: () => apiCall("optOut", true),
  debug: () => apiCall("debug", true),
  track: (eventName: string, properties?: object) => apiCall("track", eventName, properties),
  log: (logLevel: ConsoleLogLevel, ...rest: any) => apiCall("log", logLevel, rest),
};

export const SDK_VERSION = "1.1.0";
export default api;
