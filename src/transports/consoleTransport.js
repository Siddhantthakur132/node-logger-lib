export class ConsoleTransport {
  async log(level, formattedMessage) {
    if (level === "error") console.error(formattedMessage);
    else if (level === "warn") console.warn(formattedMessage);
    else console.log(formattedMessage);
  }
}
