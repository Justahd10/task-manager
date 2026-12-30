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
 * @param {[string, string][]} [params]
 */
export function useGetTasks(params = []) {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      const result = await request({
        method: "GET",
        service: "resource",
        url: "/tasks",
        details: {
          reqProps: {},
          qParams: params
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
          qParams: []
        }
      });

      return handleReqResult(result).data;
    }
  });
}