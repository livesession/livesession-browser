"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONTEXT_HEADER = exports.ConsoleLogLevel = void 0;
var ConsoleLogLevel;
(function (ConsoleLogLevel) {
    ConsoleLogLevel["log"] = "log";
    ConsoleLogLevel["info"] = "info";
    ConsoleLogLevel["warn"] = "warn";
    ConsoleLogLevel["error"] = "error";
})(ConsoleLogLevel = exports.ConsoleLogLevel || (exports.ConsoleLogLevel = {}));
/** The header server linking adds, and the name `getContextHeader` passes to its callback. */
exports.CONTEXT_HEADER = "X-LiveSession-Context";
