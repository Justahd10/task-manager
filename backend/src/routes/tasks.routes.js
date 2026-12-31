// @ts-check
import {
  verifyTaskData
} from "../middlewares/tasks.middlewares.js";
import TaskController from "../controllers/tasks.controller.js"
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
      method: "get",
      url: "/tasks/:id",
      middlewares: [],
      handler: controller.getTaskById
    },
    {
      method: "post",
      url: "/tasks",
      middlewares: [
        verifyTaskData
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