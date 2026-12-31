// @ts-check
import validators from "./schemas.js";

export default class ConfigRegister {

  constructor() {
    this.config = new Map();
  }

  /**
   * @param {import("./type").SystemConfig | "creds"} systemConfig 
   */
  add(systemConfig) {
    if (systemConfig === "creds") {
      const envData = validators.creds();
      this.config.set("creds", this.#resolveEnvFormat(envData));

    } else {
      switch (systemConfig.category) {
        case "app":
          validators.app(systemConfig.content);
          break;
        case "server":
          validators.server(systemConfig.content);
          break;
      }

      this.config.set(
        systemConfig.category,
        systemConfig.content
      );
    }
  }

  /** @param {import("./type.js").EnvData} envData */
  #resolveEnvFormat(envData) {
    return {
      postgres: {
        port: envData.POSTGRES_PORT,
        host: envData.POSTGRES_HOST,
        database: envData.POSTGRES_DB,
        user: envData.POSTGRES_USER,
        pass: envData.POSTGRES_PASS,
      }
    }
  }
}