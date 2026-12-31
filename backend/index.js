// @ts-check
import setSystemConfig from "./src/startup/config.js";
import createServer from "./src/server.js";
import createApp from "./src/app/app.js";
import tasksRoutes from "./src/routes/tasks.routes.js";
import globalMiddlewares from "./src/middlewares/global.middlewares.js";
import errorHandler from "./src/exceptions/error.handler.js";

// System configuration handling
const version = process.env.VERSION;

if (version !== "dev")
  throw new Error(`Invalid version for system configuration: ${version}`);

const configRegister = setSystemConfig(version)

// Application setting
const app = createApp(configRegister.config.get("app"));

app.setRoutes(globalMiddlewares());
app.setRoutes(tasksRoutes());
app.setErrorHandler(errorHandler);

// Server running
const server = createServer(configRegister.config.get("server"));

server.run(app);
process.on("SIGINT", () => server.close());