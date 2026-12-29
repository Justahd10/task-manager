// @ts-check
import express from "express";

/**
 * @typedef {object} AppConfig
 * @property {import("./routes/type").RouteConfig[]} routes
 */

/** 
 * @param {import("express").Application} app
 * @param {import("./routes/type").RouteConfig[]} routes
 */
function setRoutes(app, routes) {
  routes.forEach(route => {
    app[route.method](
      route.url,
      route.middlewares,
      route.handler
    )
  });
}

/**
 * @param {AppConfig} param1
 * @returns {import("express").Application}
 */
export default function createApp({ routes }) {
  const app = express();

  setRoutes(app, routes);

  return app
}