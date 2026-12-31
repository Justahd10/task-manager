// @ts-check
class Server {

  /** @param {import("./config/type").ServerConfigContent} param1 */
  constructor({ port, host }) {
    this.port = port;
    this.host = host;

    /** @type {import("node:http").Server | null} */
    this.server = null;
  }

  /** @param {import("./app/app").App} app  */
  run(app) {
    this.server = app.express.listen(this.port, this.host, (error) => {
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

/** @param {import("./config/type").ServerConfigContent} config */
export default function createServer(config) {
  return new Server(config);
}