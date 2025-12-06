// examples/server.js
import express from "express";
import { createLogger } from "../src/index.js";

const app = express();
const PORT = 3000;

// apna custom logger
const logger = createLogger({
  level: "debug",
  format: "text",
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

// request logging middleware
app.use((req, res, next) => {
  logger.info("Incoming request", {
    method: req.method,
    url: req.url,
  });
  next();
});

// simple route
app.get("/", (req, res) => {
  logger.debug("Handling / route");
  res.send("Hello from logger-powered server! 🚀");
});

// error route to test error logging
app.get("/crash", (req, res) => {
  try {
    throw new Error("Something went wrong!");
  } catch (err) {
    logger.error("Crash route error", { message: err.message });
    res.status(500).send("Error logged!");
  }
});

app.listen(PORT, () => {
  logger.info("Express server started", { port: PORT });
});
