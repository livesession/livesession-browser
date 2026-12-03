"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SDK_VERSION = void 0;
const apiCall = (name, ...args) => {
    return window.__ls(name, ...args);
};
const api = {
    init: (trackID, options) => apiCall("init", trackID, options),
    getSessionURL: (callback) => apiCall("getSessionURL", callback),
    getSessionID: (callback) => apiCall("getSessionID", callback),
    getPageViewID: (callback) => apiCall("getPageViewID", callback),
    getContextHeader: (callback) => apiCall("getContextHeader", callback),
    identify: (data) => apiCall("identify", data),
    company: (id, params) => apiCall("company", id, params),
    invalidateSession: () => apiCall("invalidateSession"),
    newPageView: (options) => apiCall("newPageView", options),
    setOptions: (options) => apiCall("setOptions", options),
    setCustomParams: (data) => apiCall("setCustomParams", data),
    off: () => apiCall("off"),
    optOut: () => apiCall("optOut", true),
    debug: () => apiCall("debug", true),
    track: (eventName, properties) => apiCall("track", eventName, properties),
    log: (logLevel, ...rest) => apiCall("log", logLevel, rest),
};
exports.SDK_VERSION = "1.1.0";
exports.default = api;
