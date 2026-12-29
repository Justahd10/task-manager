// @ts-check
import express from "express";

export class App {
  /** 
   * @param {AppConfig} param1
   */
  constructor({ prefix }) {
    this.express = express();
    this.prefix = prefix;
  }

  /** @param {import("express").Router} routes */
  setRoutes(routes) {
    this.express.use(this.prefix, routes);
  }

  /** @param {JsonConfig} jsonConfig */
  setJson(jsonConfig) {
    this.express.use(express.urlencoded(jsonConfig.urlencodedOptions))
  }
}

/**
 * @param {AppConfig} param1
 * @returns {App}
 */
export default function createApp({ prefix }) {
  const app = new App({
    prefix
  });

  return app;
}