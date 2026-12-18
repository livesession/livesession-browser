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
    /**
     * Calls back with the session's id once the session is recording (on a page view the v2 service has not joined
     * yet, once it joins); with `null` right away after an opt-out. Off the v2 protocol the id cannot be linked: to
     * link a request, send `getContextHeader`'s value. The callback may never run (no tracking script, a script
     * without this call, a page view the v2 service never joins, a call still waiting at an opt-out): race it against
     * a timeout.
     */
    getSessionID: (callback: SessionIDCallback) => any;
    /**
     * Calls back with the page view's id once the session is recording (on a page view the v2 service has not joined
     * yet, once it joins); with `null` right away after an opt-out. Off the v2 protocol the id cannot be linked: to
     * link a request, send `getContextHeader`'s value. The callback may never run (no tracking script, a script
     * without this call, a page view the v2 service never joins, a call still waiting at an opt-out): race it against
     * a timeout.
     */
    getPageViewID: (callback: PageViewIDCallback) => any;
    /**
     * Calls back with the `X-LiveSession-Context` header's value and name once the session is recording (on a page
     * view the v2 service has not joined yet, once it joins); works without `serverLinking`. The value is `null` when
     * the page is not on the v2 protocol, before the v2 service has answered, after `off()`, once the session has
     * expired, and after an opt-out. The callback may never run (no tracking script, a script without this call, a
     * page view the v2 service never joins, a call still waiting at an opt-out): race it against a timeout.
     */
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
