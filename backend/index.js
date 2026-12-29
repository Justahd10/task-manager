// @ts-check
import createServer from "./src/server.js";
import createApp from "./src/app.js";
import tasksRoutes from "./src/routes/tasks.routes.js";

/**
 * @type {import("./src/app.js").AppConfig}
 */
const appConfig = {
  routes: [...tasksRoutes()]
}

const app = createApp(appConfig)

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