import { getEnvs } from "@/config/envs";
import { Server } from "@/presentation/server";
import { WebSocketServer } from "@/presentation/websocket-server";
import { AppRoutes } from "@/presentation/router";
import { createServer } from "node:http";

const main = () => {
  const { PORT: port } = getEnvs();
  const server = new Server({ port });

  const httpServer = createServer(server.app);

  const websocketServer = new WebSocketServer({
    server: httpServer,
    path: "/ws",
  });

  const appRouter = new AppRoutes();
  server.setRoutes(appRouter.routes);

  httpServer.listen(port, () => {
    console.log(`Server istening on port ${port}`);
  });
  websocketServer.start();
};

(async () => {
  main();
})();
