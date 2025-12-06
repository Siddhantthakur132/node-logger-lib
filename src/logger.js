import { LEVELS, DEFAULT_LEVEL } from "./levels.js";
import { formatLogObject, formatText, formatJson } from "./formatter.js";
import { ConsoleTransport } from "./transports/consoleTransport.js";
import { FileTransport } from "./transports/fileTransport.js";

export class Logger {
  constructor(config = {}) {
    this.level = config.level || DEFAULT_LEVEL;
    this.format = config.format || "text";
    this.transports = [];

    // console transport
    if (config.console !== false) {
      this.transports.push(new ConsoleTransport());
    }

    // main file transport (all levels)
    if (config.file?.enabled) {
      this.transports.push(
        new FileTransport({
          filename: config.file.filename || "logs/app.log",
        })
      );
    }

    // error-only file transport
    if (config.errorFile?.enabled) {
      this.transports.push(
        new FileTransport({
          filename: config.errorFile.filename || "logs/error.log",
          onlyLevel: "error",
        })
      );
    }
  }

  isLevelEnabled(level) {
    return LEVELS[level] >= (LEVELS[this.level] ?? LEVELS[DEFAULT_LEVEL]);
  }

  async log(level, message, meta = {}) {
    if (!this.isLevelEnabled(level)) return;

    const logObj = formatLogObject(level, message, meta);

    const formatted =
      this.format === "json" ? formatJson(logObj) : formatText(logObj);

    await Promise.all(this.transports.map((t) => t.log(level, formatted)));
  }

  debug(msg, meta) { return this.log("debug", msg, meta); }
  info(msg, meta)  { return this.log("info", msg, meta); }
  warn(msg, meta)  { return this.log("warn", msg, meta); }
  error(msg, meta) { return this.log("error", msg, meta); }
}
