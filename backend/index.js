// @ts-check
import createServer from "./src/server.js";
import createApp from "./src/app/app.js";
import tasksRoutes from "./src/routes/tasks.routes.js";
import globalMiddlewares from "./src/middlewares/global.middlewares.js";

const app = createApp({
  prefix: "/api"
});

app.setRoutes(globalMiddlewares());
app.setRoutes(tasksRoutes());

if (process.env.PORT && process.env.HOST) {
  const server = createServer({
    port: process.env.PORT,
    host: process.env.HOST
  });

  server.run(app);
} else {
  console.error("Missing env injection.");
  process.exit(1);
}