// @ts-check
import ClientSideError from "../exceptions/ClientSideError.js";

export default class TaskController {

  constructor() {

  }

  /** @type {import("express").RequestHandler} */
  getTasks(req, res, next) {
    return res.status(200).json({
      tasks: [
        {
          id: "1",
          title: "Tarefa 1",
          description: "Descrição da tarefa 1"
        },
        {
          id: "2",
          title: "Tarefa 2",
          description: "Descrição da tarefa 2"
        }
      ]
    });
  }

  /** @type {import("express").RequestHandler} */
  getTaskById(req, res, next) {
    const tasks = [{id: "3", title: "Tarefa 3", description: "Descirção da tarefa 3"}];
    const task = tasks.find(task => task.id === req.params.id);

    if (!task) {
      return next(new ClientSideError({
        code: "TASK_NOT_FOUND",
        items: req.params.id
      }))
    };

    return res.status(200).json({
      task: task
    });
  }

  /** @type {import("express").RequestHandler} */
  createTask(req, res, next) {
    return res.status(201).json({
      taskId: 123
    })
  }
}