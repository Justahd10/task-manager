// @ts-check
import createServer from "./src/server.js";
import createApp from "./src/app/app.js";
import tasksRoutes from "./src/routes/tasks.routes.js";
import globalMiddlewares from "./src/middlewares/global.middlewares.js";
import errorHandler from "./src/exceptions/error.handler.js";

// Application setting
const app = createApp({
  prefix: "/api"
});

app.setBodyParser({
  urlencodedOptions: {
    extended: true
  }
});
app.setRoutes(globalMiddlewares());
app.setRoutes(tasksRoutes());
app.setErrorHandler(errorHandler);

// Server running
if (process.env.PORT && process.env.HOST) {
  const server = createServer({
    port: process.env.PORT,
    host: process.env.HOST
  });

  server.run(app);

  process.on("SIGINT", () => server.close());
} else {
  console.error("Missing env injection.");
  process.exit(1);
}