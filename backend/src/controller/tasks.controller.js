// @ts-check

export default class TaskController {

  constructor() {

  }

  /** @type {import("express").RequestHandler} */
  getTasks(req, res, next) {
    return res.status(200).json({
      taskData: [
        {
          title: "Tarefa 1",
          description: "Descrição da tarefa 1"
        },
        {
          title: "Tarefa 2",
          description: "Descrição da tarefa 2"
        }
      ]
    });
  }
}