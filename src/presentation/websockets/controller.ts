import {
  RequestType,
  WebSocketRequest,
  WebSocketRequestSchema,
} from "@/application/dtos/websocket.dto";
import { GetActiveUsersUseCase } from "@/application/use-cases/websocket/get-active-users.use-case";
import { UserLeftUseCase } from "@/application/use-cases/websocket/user-left.use-case";
import { UserLoggedUseCase } from "@/application/use-cases/websocket/user-logged.use-case";
import { WebSocketServer } from "ws";
import z from "zod";

interface Params {
  wss: WebSocketServer;
  userLoggedUseCase: UserLoggedUseCase;
  userLeftUseCase: UserLeftUseCase;
  getActiveUsersUseCase: GetActiveUsersUseCase;
}

export type ChatNotifier = (request: WebSocketRequest) => void;

export class WebSocketController {
  private readonly wss: WebSocketServer;
  private readonly userLoggedUseCase: UserLoggedUseCase;
  private readonly userLeftUseCase: UserLeftUseCase;
  private readonly getActiveUsersUseCase: GetActiveUsersUseCase;
  constructor(params: Params) {
    const { wss, userLoggedUseCase, userLeftUseCase, getActiveUsersUseCase } =
      params;
    this.wss = wss;
    this.userLoggedUseCase = userLoggedUseCase;
    this.userLeftUseCase = userLeftUseCase;
    this.getActiveUsersUseCase = getActiveUsersUseCase;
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
              message: `Invalid format for request message: ${z.prettifyError(error)}`,
            };
            ws.send(JSON.stringify(errorMessage));
            return;
          }
          await this.handleMessage(checkedRequest);
        } catch (error) {
          const errorMsg = (error as any).message ?? "unknown error";
          const errorMessage = {
            type: "ERROR",
            message: `Something went wrong while handling your request: ${errorMsg}`,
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
      case RequestType.GET_ACTIVE_USERS: {
        await this.getActiveUsersUseCase.execute(request.payload);
        break;
      }
    }
  };
}
