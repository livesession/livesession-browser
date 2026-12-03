export var ConsoleLogLevel;
(function (ConsoleLogLevel) {
    ConsoleLogLevel["log"] = "log";
    ConsoleLogLevel["info"] = "info";
    ConsoleLogLevel["warn"] = "warn";
    ConsoleLogLevel["error"] = "error";
})(ConsoleLogLevel || (ConsoleLogLevel = {}));
/** The header server linking adds, and the name `getContextHeader` passes to its callback. */
export const CONTEXT_HEADER = "X-LiveSession-Context";
