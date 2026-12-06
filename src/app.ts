import "reflect-metadata";
import { getEnvs } from "@/config/envs";
import { AppServer } from "@/presentation/rest/app-server";
import { AppWebSocketServer } from "@/presentation/websockets/app-websocket-server";
import { AppRoutes } from "@/presentation/rest/router";
import { AuthRoutes } from "@/presentation/rest/auth/routes";
import { AuthController } from "@/presentation/rest/auth/controller";
import { RegisterUseCase } from "@/application/use-cases/restful/register.use-case";
import { BycryptHasher, JwtProvider } from "@/infraestructure/services";
import { initPostgres } from "@/config/init-postgres";
import { PostgresUserRepository } from "@/infraestructure/repositories/postgres-user.repository";
import { AuthMiddlewares } from "@/presentation/rest/auth/middlewares";
import { LoginUseCase } from "@/application/use-cases/restful/login.use-case";
import { WebSocketController } from "@/presentation/websockets/controller";
import { WsWebSocketRepository } from "@/infraestructure/repositories/ws-websocket.repository";
import { UserLoggedUseCase } from "./application/use-cases/websocket/user-logged.use-case";
import { UserLeftUseCase } from "@/application/use-cases/websocket/user-left.use-case";
import { GetActiveUsersUseCase } from "@/application/use-cases/websocket/get-active-users.use-case";

const main = async () => {
  const { REST_PORT, WSS_PORT, ACCESS_TOKEN_DURATION, TOKEN_SECRET } =
    getEnvs();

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

  const webSocketRepository = new WsWebSocketRepository();
  const appWebsocketServer = new AppWebSocketServer({
    port: WSS_PORT,
    tokenProvider,
    userRepository,
    wss: webSocketRepository.wss_instance,
  });

  const userLoggedUseCase = new UserLoggedUseCase({
    webSocketRepository,
  });

  const userLeftUseCase = new UserLeftUseCase({
    webSocketRepository,
  });
  const getActiveUsersUseCase = new GetActiveUsersUseCase({
    webSocketRepository,
  });

  const { chatNotifier: _chatNotifier } = new WebSocketController({
    wss: webSocketRepository.wss_instance,
    userLoggedUseCase,
    userLeftUseCase,
    getActiveUsersUseCase,
  });

  const appServer = new AppServer({
    port: REST_PORT,
  });
  appServer.setRoutes(appRouter.routes);

  await initPostgres();
  appWebsocketServer.start();
  appServer.start();
};

(async () => {
  await main();
})();
