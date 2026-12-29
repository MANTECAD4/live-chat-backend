import "reflect-metadata";
import { getEnvs } from "@/config/envs";
import { AppServer } from "@/presentation/rest/app-server";
import { AppWebSocketServer } from "@/presentation/websockets/app-websocket-server";
import { AppRoutes } from "@/presentation/rest/router";
import { UserRoutes } from "@/presentation/rest/user/routes";
import { UserController } from "@/presentation/rest/user/controller";
import { initPostgres } from "@/config/init-postgres";
import { PostgresUserRepository } from "@/infraestructure/repositories/postgres-user.repository";
import { WebSocketController } from "@/presentation/websockets/controller";
import { WsWebSocketRepository } from "@/infraestructure/repositories/ws-websocket.repository";
import { UserLoggedUseCase } from "./application/use-cases/websocket/user/user-logged.use-case";
import { UserLeftUseCase } from "@/application/use-cases/websocket/user/user-left.use-case";
import { GetUsersUseCase } from "@/application/use-cases/websocket/user/get-users.use-case";
import { GetMeInfoUserCase } from "@/application/use-cases/restful/user/get-me-info.use-case";
import { AuthMiddlewares } from "@/presentation/auth/middlewares";
import { RegisterUseCase } from "@/application/use-cases/restful/user/register.use-case";
import { UserMiddlewares } from "./presentation/rest/user/middlewares";
import { CheckUsernameUseCase } from "@/application/use-cases/restful/user/check-username.use-case";
import { UserRegisteredUseCase } from "@/application/use-cases/websocket/user/user-registered.use-case";

const main = async () => {
  const { REST_PORT, WSS_PORT, CLERK_SECRET_KEY, AUTHORIZED_PARTIES } =
    getEnvs();

  const userRepository = new PostgresUserRepository();

  //!WEBSOCKETS
  const webSocketRepository = new WsWebSocketRepository();
  const appWebsocketServer = new AppWebSocketServer({
    port: WSS_PORT,
    wss: webSocketRepository.wss_instance,
    authorizedParties: AUTHORIZED_PARTIES,
    clerkSecret: CLERK_SECRET_KEY,
    userRepository,
  });

  const userLoggedUseCase = new UserLoggedUseCase({
    webSocketRepository,
  });

  const userLeftUseCase = new UserLeftUseCase({
    webSocketRepository,
  });
  const getUsersUseCase = new GetUsersUseCase({
    webSocketRepository,
    userRepository,
  });

  const userRegisteredUseCase = new UserRegisteredUseCase({
    webSocketRepository,
  });

  const { chatNotifier: notifier } = new WebSocketController({
    wss: webSocketRepository.wss_instance,
    userLoggedUseCase,
    userLeftUseCase,
    getUsersUseCase,
    userRegisteredUseCase,
  });

  //!REST API
  const getMeInfoUseCase = new GetMeInfoUserCase({ userRepository });
  const registerUseCase = new RegisterUseCase({ userRepository, notifier });
  const checkUserUseCase = new CheckUsernameUseCase({ userRepository });

  const userController = new UserController(
    getMeInfoUseCase,
    registerUseCase,
    checkUserUseCase,
  );
  const userMiddlewares = new UserMiddlewares();

  const userRoutes = new UserRoutes({
    controller: userController,
    userMiddlewares,
  });

  const appRouter = new AppRoutes(userRoutes);

  const authMiddlewares = new AuthMiddlewares();

  const appServer = new AppServer({
    port: REST_PORT,
    authMiddlewares,
    authorizedParties: AUTHORIZED_PARTIES,
  });
  appServer.setRoutes(appRouter.routes);

  //! SERVER INIT
  await initPostgres();
  appWebsocketServer.start();
  appServer.start();
};

(async () => {
  await main();
})();
