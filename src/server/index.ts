// src/custom-server.ts
import "dotenv/config";
import express from "express";
import next from "next";
import Logger from "./helpers/logger";
import errorHandlerMiddleware from "./middleware/errorHandler";
import serverUrlPathMiddleware from "./middleware/serverUrlPath";

const { APP_ENV, NODE_ENV, NODE_PORT } = process.env;
const isDev = NODE_ENV !== "production" || APP_ENV === "local";

// All other require statements must be done after the sensor is initialized.
if (isDev) {
  // Nodemon Debugger
  console.log("Started New Process:", process.pid);
  process.on("SIGUSR2", () => {
    // Delay process termination
    setTimeout(() => {
      console.log("Shutting Down Old Process:", process.pid);
      process.exit(0);
    }, 100);
  });
}

const nextApp = next({ dev: isDev });
const handle = nextApp.getRequestHandler();
const server = express();
server.set("title", "Otto+Info");
server.disable("x-powered-by"); // Remove -> `X-Powered-By: Express

nextApp
  .prepare()
  .then(() => {
    // if (!isDev) {
    //   server.use(compression());
    // }
    // container liveness probe
    server.get("/heartbeat", (req, res) => {
      Logger.info("heartbeat");
      res.json({ health: "OK" });
    });

    // Updating SERVER Request ( remove STORE_LOCALE ) => url & path
    server.use(serverUrlPathMiddleware);

    // Define custom routes before the default handler
    server.get("/hello", (req, res) => {
      res.send("Hello!!!");
    });
    // Define custom routes before the default handler
    server.get("/api/test", (req, res) => {
      res.json({
        message: "Hello from the custom API route!",
        payload: { name: "Api Test" },
        success: true,
      });
    });

    server.use("/api", (req, res, next) => {
      throw new Error("Not implemented");
    });

    // Let Next.js handle all other routes
    // server.all("*", (req, res) => {
    //   return handle(req, res);
    // });
    // The catch-all middleware:
    // Use app.use() to catch all HTTP methods for any unmatched path
    server.use((req, res, next) => {
      return handle(req, res);
    });

    // Redirect for Bad URLS - Unknown Routes or NEXT.js Pages
    // server.use("*", unknownPageRouteMiddleware);
    // Server
    server.listen(NODE_PORT, (err) => {
      if (err) throw err;
      Logger.info(`> Ready on http://localhost:${NODE_PORT}`);
      // INITIAL setup of SINGLETONS and prefetch data
      // serverSetup();
      // console.log(`> Ready on http://localhost:3001`);
    });
    // Error Handling Middleware - Array of Middleware
    server.use(errorHandlerMiddleware);
  })
  .catch((error: unknown) => {
    // Handle the error!
    Logger.error(`Error Starting App`, { error });
    // Slack.sendNotification({
    //   title: "Error Starting Easel App",
    //   type: "error",
    //   error,
    // });
    // Kill Process
    console.error("Error Starting App", error);
    process.exit(1);
  });
