export declare enum ConsoleLogLevel {
    log = "log",
    info = "info",
    warn = "warn",
    error = "error"
}
/** Custom properties: up to 50, each a string, a number or a boolean. */
export type Params = Record<string, string | number | boolean>;
/**
 * A company, as `company(id, params)` and `identify({ company })` take it.
 * `company_id` is your own company id, verbatim, max 128 bytes (an empty or
 * longer id is refused by the script, never cut). `name`, `url` and
 * `logo_url` are the company's own fields; `params` its custom properties.
 * Companies are scoped to your account; the latest company set wins, for the
 * browser and for the identified user.
 */
export interface CompanyData {
    company_id: string;
    name?: string;
    url?: string;
    logo_url?: string;
    params?: Params;
}
/**
 * The visitor's identity, as `identify(data)` takes it. `uid` is your own
 * immutable user id (a string, or a number for numeric ids), max 128 bytes.
 */
export interface IdentifyData {
    uid?: string | number;
    name?: string;
    email?: string;
    params?: Params;
    company?: CompanyData;
}
/**
 * Which of the page's own `fetch` and `XMLHttpRequest` calls carry the
 * `X-LiveSession-Context` header (the `serverLinking` option):
 *
 * - `true`: same-origin requests (relative URLs included).
 * - a list: same-origin requests, plus the hosts it lists: a bare hostname
 *   with no scheme, port or path (`"api.example.com"`; it matches every port),
 *   `"*.example.com"` (its subdomains at any depth, not `example.com` itself)
 *   or a RegExp tested against the absolute URL (anchor it:
 *   `/^https:\/\/api\.example\.com\//`). An empty list is `true`.
 * - `false` or `null`: off.
 *
 * Needs a tracking script that supports it, run with `protocol: "v2"` (pass it
 * to `init`); elsewhere the option is ignored.
 */
export type ServerLinking = boolean | null | ReadonlyArray<string | RegExp>;
/**
 * The tracking script's options, as `init(trackID, options)` and
 * `setOptions(options)` take them. Options without a type here are passed
 * through as they are.
 */
export interface Options {
    /**
     * Adds the `X-LiveSession-Context` header to the page's requests to your
     * backend: see `ServerLinking`. Needs `protocol: "v2"`.
     */
    serverLinking?: ServerLinking;
    [option: string]: any;
}
/** The header server linking adds, and the name `getContextHeader` passes to its callback. */
export declare const CONTEXT_HEADER = "X-LiveSession-Context";
export type ContextHeaderName = typeof CONTEXT_HEADER;
/** `getSessionID`'s callback: the current session's id, or `null` once the visitor opted out. */
export type SessionIDCallback = (sessionID: string | null) => void;
/** `getPageViewID`'s callback: the current page view's id, or `null` once the visitor opted out. */
export type PageViewIDCallback = (pageViewID: string | number | null) => void;
/**
 * `getContextHeader`'s callback: the header's value
 * (`ses_<session>;vis_<visitor>;pv_<page view>`) and its name. The value is
 * `null` where nothing is linked: without `protocol: "v2"` (the tracking
 * script's default protocol links nothing), after `off()`, once the session
 * has expired, or once the visitor opted out.
 */
export type ContextHeaderCallback = (value: string | null, name: ContextHeaderName) => void;
