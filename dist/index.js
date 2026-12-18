"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONTEXT_HEADER = void 0;
const snippet_1 = require("./snippet");
const api_1 = require("./api");
var api_types_1 = require("./api.types");
Object.defineProperty(exports, "CONTEXT_HEADER", { enumerable: true, get: function () { return api_types_1.CONTEXT_HEADER; } });
const sdkOptionsDefaults = {
    devMode: false,
    scriptURL: snippet_1.defaultScriptURL,
};
let opts = Object.assign({}, sdkOptionsDefaults);
const isLoaded = () => window.__ls;
const getApiMethod = (name) => {
    if (!isLoaded()) {
        throw new Error("LiveSession is not loaded. Call init() before calling other API functions");
    }
    const objectAPI = api_1.default;
    if (!objectAPI.hasOwnProperty(name)) {
        throw new Error(`method "${name}" doesn't exist`);
    }
    if (opts.devMode) {
        const msg = `Skipping method: ${name}, devMode enabled`;
        console.warn(msg);
        return () => msg;
    }
    return objectAPI[name];
};
const safeCall = (name) => {
    return (args) => {
        const apiMethod = getApiMethod(name);
        if (apiMethod) {
            return apiMethod(args);
        }
    };
};
const safeCallManyArgs = (name) => {
    return (...args) => {
        const apiMethod = getApiMethod(name);
        if (apiMethod) {
            return apiMethod(...args);
        }
    };
};
const _init = (trackID, options, sdkOptions = sdkOptionsDefaults) => {
    opts = Object.assign(Object.assign({}, sdkOptionsDefaults), sdkOptions);
    if (isLoaded()) {
        console.warn("LiveSession already inited (skipping init() call)");
        return;
    }
    if (!trackID) {
        throw new Error(`trackID is required`);
    }
    (0, snippet_1.default)(window, document, "script", sdkOptions.scriptURL);
    return api_1.default.init(trackID, options);
};
exports.default = {
    init: _init,
    getSessionURL: safeCall("getSessionURL"),
    /**
     * Calls back with the session's id once the session is recording (on a page view the v2 service has not joined
     * yet, once it joins); with `null` right away after an opt-out. Off the v2 protocol the id cannot be linked: to
     * link a request, send `getContextHeader`'s value. The callback may never run (no tracking script, a script
     * without this call, a page view the v2 service never joins, a call still waiting at an opt-out): race it against
     * a timeout.
     */
    getSessionID: function (callback) {
        return safeCall("getSessionID")(callback);
    },
    /**
     * Calls back with the page view's id once the session is recording (on a page view the v2 service has not joined
     * yet, once it joins); with `null` right away after an opt-out. Off the v2 protocol the id cannot be linked: to
     * link a request, send `getContextHeader`'s value. The callback may never run (no tracking script, a script
     * without this call, a page view the v2 service never joins, a call still waiting at an opt-out): race it against
     * a timeout.
     */
    getPageViewID: function (callback) {
        return safeCall("getPageViewID")(callback);
    },
    /**
     * Calls back with the `X-LiveSession-Context` header's value and name once the session is recording (on a page
     * view the v2 service has not joined yet, once it joins); works without `serverLinking`. The value is `null` when
     * the page is not on the v2 protocol, before the v2 service has answered, after `off()`, once the session has
     * expired, and after an opt-out. The callback may never run (no tracking script, a script without this call, a
     * page view the v2 service never joins, a call still waiting at an opt-out): race it against a timeout.
     */
    getContextHeader: function (callback) {
        return safeCall("getContextHeader")(callback);
    },
    identify: safeCall("identify"),
    company: function (id, params) {
        return safeCallManyArgs("company")(id, params);
    },
    invalidateSession: safeCall("invalidateSession"),
    newPageView: safeCall("newPageView"),
    setOptions: safeCall("setOptions"),
    setCustomParams: safeCall("setCustomParams"),
    off: safeCall("off"),
    optOut: safeCall("optOut"),
    debug: safeCall("debug"),
    track: function (eventName, properties) {
        safeCallManyArgs("track")(eventName, properties);
    },
    log: function (logLevel, ...args) {
        safeCallManyArgs("log")(logLevel, ...args);
    },
};
