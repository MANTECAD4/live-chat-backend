import "reflect-metadata";
import { getEnvs } from "@/config/envs";
import { Server } from "@/presentation/server";
import { WebSocketServer } from "@/presentation/websocket-server";
import { AppRoutes } from "@/presentation/router";
import { createServer } from "node:http";
import { AuthRoutes } from "@/presentation/auth/routes";
import { AuthController } from "@/presentation/auth/controller";
import { RegisterUseCase } from "@/application/use-cases/register.use-case";
import { BycryptHasher, JwtProvider } from "@/infraestructure/services";
import { initPostgres } from "@/config/init-postgres";
import { Router } from "express";
import { PostgresUserRepository } from "@/infraestructure/repositories/postgres-user.repository";
import { AuthMiddlewares } from "@/presentation/auth/middlewares";

const main = async () => {
  const { PORT } = getEnvs();
  const server = new Server({ port: PORT });

  const httpServer = createServer(server.app);

  const websocketServer = new WebSocketServer({
    server: httpServer,
    path: "/ws",
  });

  const strongHasher = new BycryptHasher();
  const tokenProvider = new JwtProvider("im-a-jwt-secret");
  const userRepository = new PostgresUserRepository();

  const registerUseCase = new RegisterUseCase({
    accessTokenDuration: 30,
    strongHasher,
    tokenProvider,
    userRepository,
  });
  const authController = new AuthController(registerUseCase);
  const authMiddlewares = new AuthMiddlewares();
  const authRoutes = new AuthRoutes({
    controller: authController,
    authMiddlewares,
  });
  const appRouter = new AppRoutes(authRoutes);
  server.setRoutes(appRouter.routes);

  await initPostgres();
  httpServer.listen(PORT, () => {
    console.log(`Server istening on port ${PORT}`);
  });
  websocketServer.start();
};

(async () => {
  await main();
})();
