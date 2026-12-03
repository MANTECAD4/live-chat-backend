import "reflect-metadata";
import { getEnvs } from "@/config/envs";
import { AppServer } from "@/presentation/app-server";
import { AppWebSocketServer } from "@/presentation/app-websocket-server";
import { AppRoutes } from "@/presentation/router";
import { AuthRoutes } from "@/presentation/auth/routes";
import { AuthController } from "@/presentation/auth/controller";
import { RegisterUseCase } from "@/application/use-cases/register.use-case";
import { BycryptHasher, JwtProvider } from "@/infraestructure/services";
import { initPostgres } from "@/config/init-postgres";
import { PostgresUserRepository } from "@/infraestructure/repositories/postgres-user.repository";
import { AuthMiddlewares } from "@/presentation/auth/middlewares";
import { LoginUseCase } from "@/application/use-cases/login.use-case";

const main = async () => {
  const { PORT, ACCESS_TOKEN_DURATION, TOKEN_SECRET } = getEnvs();
  const appWebsocketServer = new AppWebSocketServer({
    path: "/ws",
    port: PORT + 1,
  });
  const appServer = new AppServer({
    port: PORT,
  });

  const strongHasher = new BycryptHasher();
  const tokenProvider = new JwtProvider(TOKEN_SECRET);
  const userRepository = new PostgresUserRepository();

  const registerUseCase = new RegisterUseCase({
    strongHasher,
    tokenProvider,
    userRepository,
  });
  const loginUseCase = new LoginUseCase({
    strongHasher,
    tokenProvider,
    userRepository,
  });

  const authController = new AuthController(
    registerUseCase,
    loginUseCase,
    ACCESS_TOKEN_DURATION,
  );
  const authMiddlewares = new AuthMiddlewares(tokenProvider, userRepository);
  const authRoutes = new AuthRoutes({
    controller: authController,
    authMiddlewares,
  });
  const appRouter = new AppRoutes(authRoutes);
  appServer.setRoutes(appRouter.routes);

  await initPostgres();
  appWebsocketServer.start();
  appServer.start();
};

(async () => {
  await main();
})();
