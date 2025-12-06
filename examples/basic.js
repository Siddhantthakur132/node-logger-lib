import { createLogger } from "../src/index.js";

const logger = createLogger({
  level: "debug",
  format: "text",   // ya "json"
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

async function start() {
  await logger.debug("Debug start", { step: 1 });
  await logger.info("Server running", { port: 3000 });
  await logger.warn("Memory high", { usage: "850MB" });
  await logger.error("DB connection failed", { code: "ECONNREFUSED" });
}

start();
