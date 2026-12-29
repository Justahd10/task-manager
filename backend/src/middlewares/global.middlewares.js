// @ts-check
import express from "express";

/** @type {import("express").RequestHandler} */
function logRequest(req, res, next) {
  console.log(`${req.method} | ${req.url} | ${new Date().toISOString()}`);

  return next();
}

/** @type {() => import("express").Router} */
export default () => {
  const router = express.Router();
  const middlewares = [
    logRequest
  ];

  middlewares.forEach(
    middleware => router.use(middleware)
  );

  return router
}