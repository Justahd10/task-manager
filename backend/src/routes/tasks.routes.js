// @ts-check
import {
  validateTaskFormat
} from "../middlewares/tasks.middlewares.js";
import TaskController from "../controller/tasks.controller.js"
import express from "express";

/** 
 * @returns {import("express").Router}
*/
export default () => {
  const controller = new TaskController();
  const router = express.Router();

  /** @type {import("./type.js").RouteConfig[]} */
  const routes = [
    {
      method: "get",
      url: "/tasks",
      middlewares: [],
      handler: controller.getTasks
    },
    {
      method: "post",
      url: "/tasks",
      middlewares: [
        validateTaskFormat
      ],
      handler: controller.createTask
    }
  ];
  
  routes.forEach(route => {
    router[route.method](
      route.url,
      route.middlewares,
      route.handler
    )
  });

  return router
}