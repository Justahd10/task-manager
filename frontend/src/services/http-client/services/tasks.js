// @ts-check

import { useMutation, useQuery } from "@tanstack/react-query";
import request, { handleReqResult } from "../index.js";

/**
 * @typedef {object} Task
 * @property {object} content
 * @property {string} content.title
 * @property {string} content.description
 * @property {TaskPriority} priority
 */

/** @typedef {"high" | "medium" | "low"} TaskPriority */

/**
 * @param {"completed" | "pending" } [status]
 * @param {TaskPriority} [priority]
 * @param {string} [text]
 */
export function useGetTasks(status, priority, text) {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      const result = await request({
        method: "GET",
        service: "resource",
        url: "/tasks",
        details: {
          reqProps: {},
          qParams: {

          }
        }
      });

      return handleReqResult(result).data;
    }
  });
}

export function useCreateTask() {
  return useMutation({
    mutationKey: ["tasks"],

    /** @param {Task} taskData */
    mutationFn: async (taskData) => {
      const result = await request({
        method: "POST",
        service: "resource",
        url: "/tasks",
        details: {
          reqProps: {
            body: {
              content: taskData.content,
              priority: taskData.priority
            }
          },
          qParams: {}
        }
      });

      return handleReqResult(result).data;
    }
  });
}