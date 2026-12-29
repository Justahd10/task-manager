// @ts-check
import ClientSideError from "../exceptions/ClientSideError.js";

/** @type {import("express").RequestHandler} */
export function verifyTaskData(req, res, next) {
  const regex = /^\s*$/;
  const title = req.body?.title;

  if (typeof title !== "string" || regex.test(title)) {
    return next(new ClientSideError({
      code: "TITLE_REQUIRED", 
      items: title
    }));
  };

  return next();
}