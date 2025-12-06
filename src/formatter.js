export function formatLogObject(level, message, meta = {}) {
  return {
    timestamp: new Date().toISOString(),
    level,
    message,
    meta,
  };
}

export function formatText(logObj) {
  const { timestamp, level, message, meta } = logObj;

  let metaPart = "";

  if (meta && Object.keys(meta).length) {
    metaPart = " " + JSON.stringify(meta);
  }

  return `[${timestamp}] [${level.toUpperCase()}] ${message}${metaPart}`;
}

export function formatJson(logObj) {
  return JSON.stringify(logObj);
}
