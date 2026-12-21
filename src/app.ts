import "reflect-metadata";
import { getEnvs } from "@/config/envs";
import { AppServer } from "@/presentation/rest/app-server";
import { AppWebSocketServer } from "@/presentation/websockets/app-websocket-server";
import { AppRoutes } from "@/presentation/rest/router";
import { UserRoutes } from "@/presentation/rest/user/routes";
import { UserController } from "@/presentation/rest/user/controller";
import { JwtProvider } from "@/infraestructure/services";
import { initPostgres } from "@/config/init-postgres";
import { PostgresUserRepository } from "@/infraestructure/repositories/postgres-user.repository";
import { WebSocketController } from "@/presentation/websockets/controller";
import { WsWebSocketRepository } from "@/infraestructure/repositories/ws-websocket.repository";
import { UserLoggedUseCase } from "./application/use-cases/websocket/user-logged.use-case";
import { UserLeftUseCase } from "@/application/use-cases/websocket/user-left.use-case";
import { GetActiveUsersUseCase } from "@/application/use-cases/websocket/get-active-users.use-case";
import { GetMeInfoUserCase } from "@/application/use-cases/restful/user/get-me-info.use-case";
import { AuthMiddlewares } from "@/presentation/auth/middlewares";
import { SetMeInfoUseCase } from "@/application/use-cases/restful/user/set-me-info.use-case";
import { UserMiddlewares } from "./presentation/rest/user/middlewares";
import { CheckUsernameUseCase } from "@/application/use-cases/restful/user/check-username.use-case";

const main = async () => {
  const { REST_PORT, WSS_PORT, TOKEN_SECRET } = getEnvs();

  const tokenProvider = new JwtProvider(TOKEN_SECRET);
  const userRepository = new PostgresUserRepository();

  const getMeInfoUseCase = new GetMeInfoUserCase({ userRepository });
  const setMeInfoUseCase = new SetMeInfoUseCase({ userRepository });
  const checkUserUseCase = new CheckUsernameUseCase({ userRepository });

  const userController = new UserController(
    getMeInfoUseCase,
    setMeInfoUseCase,
    checkUserUseCase,
  );
  const userMiddlewares = new UserMiddlewares();

  const userRoutes = new UserRoutes({
    controller: userController,
    userMiddlewares,
  });

  const appRouter = new AppRoutes(userRoutes);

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

  const authMiddlewares = new AuthMiddlewares();

  const appServer = new AppServer({
    port: REST_PORT,
    authMiddlewares,
  });
  appServer.setRoutes(appRouter.routes);

  await initPostgres();
  appWebsocketServer.start();
  appServer.start();
};

(async () => {
  await main();
})();
