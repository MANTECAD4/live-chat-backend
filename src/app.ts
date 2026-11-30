import { getEnvs } from "@/config/envs";
import { Server } from "@/presentation/server";
import { WebSocketServer } from "@/presentation/websocket-server";
import { AppRoutes } from "@/presentation/router";
import { createServer } from "node:http";
import { AuthRoutes } from "@/presentation/auth/routes";
import { AuthController } from "@/presentation/auth/controller";

const main = () => {
  const { PORT: port } = getEnvs();
  const server = new Server({ port });

  const httpServer = createServer(server.app);

  const websocketServer = new WebSocketServer({
    server: httpServer,
    path: "/ws",
  });

  const authController = new AuthController();
  const authRoutes = new AuthRoutes({ controller: authController });
  const appRouter = new AppRoutes(authRoutes);
  server.setRoutes(appRouter.routes);

  httpServer.listen(port, () => {
    console.log(`Server istening on port ${port}`);
  });
  websocketServer.start();
};

(async () => {
  main();
})();
