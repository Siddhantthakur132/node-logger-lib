import { Logger } from "./logger.js";

const defaultConfig = {
  level: "info",
  format: "text",
  console: true,
  file: {
    enabled: false,
    filename: "logs/app.log",
  },
  errorFile: {
    enabled: false,
    filename: "logs/error.log",
  },
};

export function createLogger(userConfig = {}) {
  return new Logger({
    ...defaultConfig,
    ...userConfig,
    file: {
      ...defaultConfig.file,
      ...(userConfig.file || {}),
    },
    errorFile: {
      ...defaultConfig.errorFile,
      ...(userConfig.errorFile || {}),
    },
  });
}

