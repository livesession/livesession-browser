import { ContextHeaderCallback, IdentifyData, Options, PageViewIDCallback, Params, SessionIDCallback } from "./api.types";
export { CONTEXT_HEADER } from "./api.types";
export type { CompanyData, ContextHeaderCallback, ContextHeaderName, IdentifyData, Options, PageViewIDCallback, Params, ServerLinking, SessionIDCallback, } from "./api.types";
declare global {
    interface Window {
        __ls: any;
    }
}
declare const _default: {
    init: (trackID: string, options?: Options | null | undefined, sdkOptions?: {
        devMode: boolean;
        scriptURL: string;
    }) => void;
    getSessionURL: (args?: void | undefined) => any;
    /** Calls back with the session's id when the session is recording; with `null` right away after an opt-out. */
    getSessionID: (callback: SessionIDCallback) => any;
    /** Calls back with the page view's id when the session is recording; with `null` right away after an opt-out. */
    getPageViewID: (callback: PageViewIDCallback) => any;
    /** Calls back with the `X-LiveSession-Context` header's value and name when the session is recording; works without `serverLinking`. */
    getContextHeader: (callback: ContextHeaderCallback) => any;
    identify: (args?: IdentifyData | undefined) => any;
    company: (id: string, params?: Params) => any;
    invalidateSession: (args?: null | undefined) => any;
    newPageView: (args?: object | undefined) => any;
    setOptions: (args?: Options | undefined) => any;
    setCustomParams: (args?: object | undefined) => any;
    off: (args?: null | undefined) => any;
    optOut: (args?: null | undefined) => any;
    debug: (args?: null | undefined) => any;
    track: (eventName: string, properties?: object) => void;
    log: (logLevel: string, ...args: any) => void;
};
export default _default;
