import { getEnvs } from "@/config/envs";
import { Server } from "@/presentation/server";
import { WebSocketServer } from "@/presentation/websocket-server";
import { Request, Response, Router } from "express";
import { createServer } from "node:http";

const main = () => {
  const { PORT: port } = getEnvs();
  const server = new Server({ port });

  const httpServer = createServer(server.app);

  const websocketServer = new WebSocketServer({
    server: httpServer,
    path: "/ws",
  });

  websocketServer.start();

  const appRouter = Router();

  server.setRoutes(appRouter);

  httpServer.listen(port, () => {
    console.log(`Server istening on port ${port}`);
  });
};

(async () => {
  main();
})();
