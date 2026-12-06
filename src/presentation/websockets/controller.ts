import {
  LoginPayload,
  RequestType,
  ResponseType,
  WebSocketRequest,
  WebSocketRequestSchema,
  WebSocketResponseMessage,
} from "@/application/dtos/websocket.dto";
import { UserLeftUseCase } from "@/application/use-cases/websocket/user-left.use-case";
import { UserLoggedUseCase } from "@/application/use-cases/websocket/user-logged.use-case";
import WebSocket, { WebSocketServer } from "ws";

interface Params {
  wss: WebSocketServer;
  userLoggedUseCase: UserLoggedUseCase;
  userLeftUseCase: UserLeftUseCase;
}

export type ChatNotifier = (request: WebSocketRequest) => void;

export class WebSocketController {
  private readonly wss: WebSocketServer;
  private readonly userLoggedUseCase: UserLoggedUseCase;
  private readonly userLeftUseCase: UserLeftUseCase;
  constructor(params: Params) {
    const { wss, userLoggedUseCase, userLeftUseCase } = params;
    this.wss = wss;
    this.userLoggedUseCase = userLoggedUseCase;
    this.userLeftUseCase = userLeftUseCase;
    this.configureWss();
  }

  private configureWss = () => {
    this.wss.on("connection", (ws) => {
      console.log(`User ${ws.user?.name} connected`);
      ws.on("close", () => {
        console.log(`User ${ws.user?.name} disconnected`);
        this.chatNotifier({
          type: RequestType.LOGOUT,
          payload: { id: ws.user!.id, name: ws.user!.name },
        });
      });
      ws.on("message", async (rawRequestMessage: string) => {
        try {
          const request = JSON.parse(rawRequestMessage);
          const { data: checkedRequest, error } =
            WebSocketRequestSchema.safeParse(request);
          if (error) {
            const errorMessage = {
              type: "ERROR",
              message: "Invalid format for request message",
            };
            ws.send(JSON.stringify(errorMessage));
            return;
          }
          await this.handleMessage(checkedRequest);
        } catch (error) {
          const errorMessage = {
            type: "ERROR",
            message: "Something went wrong while handling your request: ${}",
          };
          ws.send(JSON.stringify(errorMessage));
        }
      });
    });
  };

  public chatNotifier: ChatNotifier = async (request: WebSocketRequest) => {
    await this.handleMessage(request);
  };
  public handleMessage = async (request: WebSocketRequest): Promise<void> => {
    switch (request.type) {
      case RequestType.LOGIN: {
        await this.userLoggedUseCase.execute(request.payload);
        break;
      }
      case RequestType.LOGOUT: {
        await this.userLeftUseCase.execute(request.payload);
        break;
      }
    }
  };

  // private handleLogin = (payload: LoginPayload) => {
  //   const userLoggedInMessage: WebSocketResponseMessage = {
  //     type: ResponseType.USER_LOGGED,
  //     payload,
  //   };

  //   this.wss.clients.forEach((client) => {
  //     if (client.user!.id !== payload.id) {
  //       client.send(JSON.stringify(userLoggedInMessage));
  //     }
  //   });
  // };

  // private handleLogout = (payload: LoginPayload) => {
  //   const userLoggedInMessage: WebSocketResponseMessage = {
  //     type: ResponseType.USER_LOGGED_OUT,
  //     payload,
  //   };

  //   let senderWs: WebSocket | null = null;
  //   this.wss.clients.forEach((client) => {
  //     if (client.user!.id === payload.id) {
  //       senderWs = client;
  //       return;
  //     }
  //     client.send(JSON.stringify(userLoggedInMessage));
  //   });
  //   if (senderWs !== null) {
  //     this.wss.clients.delete(senderWs);
  //   }
  // };
}
