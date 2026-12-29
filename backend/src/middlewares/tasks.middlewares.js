// @ts-check
import express from "express";

/** @type {import("express").RequestHandler} */
export function validateTaskFormat(req, res, next) {
  const regex = /^\s*$/;
  const title = req.body?.title;
  const desc = req.body?.description;

  for (const value of [title, desc]) {
    if (typeof value !== "string" || regex.test(value)) {
      return res.status(400).json({
        errors: {
          type: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/400",
          status: 400,
          code: "INVALID_TASK_FORMAT",
          items: value
        }
      })
    }
  }

  return next()
}