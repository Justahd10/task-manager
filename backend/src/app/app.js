// @ts-check
import express from "express";

export class App {
  /** 
   * @param {import("./type").AppConfig} param1
   */
  constructor({ prefix }) {
    this.express = express();
    this.prefix = prefix;
  }

  /** @param {import("express").Router} routes */
  setRoutes(routes) {
    this.express.use(this.prefix, routes);
  }

  /** @param {import("./type").JsonConfig} config */
  setBodyParser(config) {
    this.express.use(express.urlencoded(config.urlencodedOptions));
    this.express.use(express.json());
  }

  /** @param {import("express").ErrorRequestHandler} handler */
  setErrorHandler(handler) {
    this.express.use(handler)
  }
}

/**
 * @param {import("../config/type").AppConfigContent} param1
 * @returns {App}
 */
export default function createApp({ prefix, bodyParser }) {
  const app = new App({ prefix });
  
  app.setBodyParser(bodyParser);

  return app;
}