import fs from "fs/promises";
import path from "path";

export class FileTransport {
  constructor(options = {}) {
    this.filename = options.filename || "logs/app.log";
    // agar sirf ek hi level store karna ho (e.g. "error")
    this.onlyLevel = options.onlyLevel || null;
  }

  async log(level, formattedMessage) {
    // agar onlyLevel set hai aur current level match nahi karta → ignore
    if (this.onlyLevel && this.onlyLevel !== level) {
      return;
    }

    const dir = path.dirname(this.filename);
    await fs.mkdir(dir, { recursive: true });

    await fs.appendFile(this.filename, formattedMessage + "\n", "utf8");
  }
}
