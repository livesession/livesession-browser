import { ConsoleLogLevel, ContextHeaderCallback, IdentifyData, Options, PageViewIDCallback, Params, SessionIDCallback } from "./api.types";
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
declare const api: apiConfig;
export declare const SDK_VERSION = "1.1.0";
export default api;
