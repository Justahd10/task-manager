// @ts-check
import TaskController from "../controller/tasks.controller.js"

/** 
 * @returns {import("./type").RouteConfig[]}
*/
export default () => {
  const controller = new TaskController();

  return [
    {
      method: "get",
      url: "/api/tasks",
      middlewares: [],
      handler: controller.getTasks
    }
  ];
}