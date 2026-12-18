import snippet, { defaultScriptURL } from "./snippet";
import api from "./api";
import { apiConfig } from "./api";
import {
  ContextHeaderCallback,
  IdentifyData,
  Options,
  PageViewIDCallback,
  Params,
  SessionIDCallback,
} from "./api.types";

export { CONTEXT_HEADER } from "./api.types";
export type {
  CompanyData,
  ContextHeaderCallback,
  ContextHeaderName,
  IdentifyData,
  Options,
  PageViewIDCallback,
  Params,
  ServerLinking,
  SessionIDCallback,
} from "./api.types";

declare global {
  interface Window {
    __ls: any;
  }
}

interface safeCallArgs {
  getSessionURL: void;
  getSessionID: SessionIDCallback;
  getPageViewID: PageViewIDCallback;
  getContextHeader: ContextHeaderCallback;
  identify: IdentifyData;
  invalidateSession: null;
  newPageView: object;
  setOptions: Options;
  setCustomParams: object;
  off: null;
  optOut: null;
  debug: null;
  log: null;
}

interface safeCallArgsManyArgs {
  track: string;
  log: string;
  company: string;
}

type Names = Omit<apiConfig, "init" | "track" | "company">;

const sdkOptionsDefaults = {
  devMode: false,
  scriptURL: defaultScriptURL,
};

let opts = {
  ...sdkOptionsDefaults,
};

const isLoaded = () => window.__ls;

const getApiMethod = (name: string) => {
  if (!isLoaded()) {
    throw new Error("LiveSession is not loaded. Call init() before calling other API functions");
  }

  const objectAPI = <Object>api;

  if (!objectAPI.hasOwnProperty(name)) {
    throw new Error(`method "${name}" doesn't exist`);
  }

  if (opts.devMode) {
    const msg = `Skipping method: ${name}, devMode enabled`;
    console.warn(msg);
    return () => msg;
  }

  return (objectAPI as any)[name];
};

const safeCall = <T extends keyof Names>(name: T) => {
  return (args?: safeCallArgs[T]) => {
    const apiMethod = getApiMethod(name);

    if (apiMethod) {
      return apiMethod(args);
    }
  };
};

const safeCallManyArgs = <T extends keyof safeCallArgsManyArgs>(name: T) => {
  return (...args: any[]) => {
    const apiMethod = getApiMethod(name);

    if (apiMethod) {
      return apiMethod(...args);
    }
  };
};

const _init = (trackID: string, options?: Options | null, sdkOptions = sdkOptionsDefaults) => {
  opts = {
    ...sdkOptionsDefaults,
    ...sdkOptions,
  };
  if (isLoaded()) {
    console.warn("LiveSession already inited (skipping init() call)");
    return;
  }
  if (!trackID) {
    throw new Error(`trackID is required`);
  }
  snippet(window, document, "script", sdkOptions.scriptURL);

  return api.init(trackID, options);
};

export default {
  init: _init,
  getSessionURL: safeCall("getSessionURL"),
  /**
   * Calls back with the session's id once the session is recording (on a page view the v2 service has not joined
   * yet, once it joins); with `null` right away after an opt-out. Off the v2 protocol the id cannot be linked: to
   * link a request, send `getContextHeader`'s value. The callback may never run (no tracking script, a script
   * without this call, a page view the v2 service never joins, a call still waiting at an opt-out): race it against
   * a timeout.
   */
  getSessionID: function (callback: SessionIDCallback) {
    return safeCall("getSessionID")(callback);
  },
  /**
   * Calls back with the page view's id once the session is recording (on a page view the v2 service has not joined
   * yet, once it joins); with `null` right away after an opt-out. Off the v2 protocol the id cannot be linked: to
   * link a request, send `getContextHeader`'s value. The callback may never run (no tracking script, a script
   * without this call, a page view the v2 service never joins, a call still waiting at an opt-out): race it against
   * a timeout.
   */
  getPageViewID: function (callback: PageViewIDCallback) {
    return safeCall("getPageViewID")(callback);
  },
  /**
   * Calls back with the `X-LiveSession-Context` header's value and name once the session is recording (on a page
   * view the v2 service has not joined yet, once it joins); works without `serverLinking`. The value is `null` when
   * the page is not on the v2 protocol, before the v2 service has answered, after `off()`, once the session has
   * expired, and after an opt-out. The callback may never run (no tracking script, a script without this call, a
   * page view the v2 service never joins, a call still waiting at an opt-out): race it against a timeout.
   */
  getContextHeader: function (callback: ContextHeaderCallback) {
    return safeCall("getContextHeader")(callback);
  },
  identify: safeCall("identify"),
  company: function (id: string, params?: Params) {
    return safeCallManyArgs("company")(id, params);
  },
  invalidateSession: safeCall("invalidateSession"),
  newPageView: safeCall("newPageView"),
  setOptions: safeCall("setOptions"),
  setCustomParams: safeCall("setCustomParams"),
  off: safeCall("off"),
  optOut: safeCall("optOut"),
  debug: safeCall("debug"),
  track: function (eventName: string, properties?: object) {
    safeCallManyArgs("track")(eventName, properties);
  },
  log: function (logLevel: string, ...args: any) {
    safeCallManyArgs("log")(logLevel, ...args);
  },
};
