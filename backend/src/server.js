// @ts-check
/**
 * @typedef {object} ServerConfig
 * @property {number | string} port
 * @property {string} host
 */

class Server {

  /** @param {ServerConfig} param1 */
  constructor({ port, host }) {
    this.port = port;
    this.host = host;

    /** @type {import("node:http").Server | null} */
    this.server = null;
  }

  /** @param {import("./app/app").App} app  */
  run(app) {
    this.server = app.express.listen(Number(this.port), this.host, (error) => {
      if (error) {
        console.error("Error on start server:", error);
        process.exit(1);
      };

      console.log(`Server running | port: ${this.port} | address: ${this.host}`);
    })
  }

  close() {
    if (this.server) {
      this.server.close((error) => {
        if (error) {
          console.error("Error closing server:", error);
          process.exit(1);
        };
        
        console.log("Server closed.");
        process.exit(0);
      })
    }
  }
}

/** @param {ServerConfig} config */
export default function createServer(config) {
  return new Server(config);
}