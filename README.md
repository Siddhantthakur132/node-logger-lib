# Node.js Logging Library

A lightweight logging library built in Node.js with:

- Log levels: `debug`, `info`, `warn`, `error`
- Multiple transports:
  - Console
  - File (`app.log`)
  - Error-only file (`error.log`)
- Text and JSON formatting
- Async file writes
- Express integration example

## Usage

```js
import { createLogger } from "./src/index.js";

const logger = createLogger({
  level: "debug",
  format: "text", // or "json"
  console: true,
  file: {
    enabled: true,
    filename: "logs/app.log",
  },
  errorFile: {
    enabled: true,
    filename: "logs/error.log",
  },
});

logger.info("Server started", { port: 3000 });
logger.error("DB failed", { code: "ECONNREFUSED" });
