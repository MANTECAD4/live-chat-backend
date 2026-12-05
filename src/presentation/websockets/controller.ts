import {
  LoginPayload,
  RequestType,
  ResponseType,
  WebSocketRequest,
  WebSocketResponseMessage,
} from "@/application/dtos/websocket.dto";
import { WebSocketServer } from "ws";

export class WebSocketController {
  constructor(private readonly wss: WebSocketServer) {}
  public handleMessage = async (request: WebSocketRequest): Promise<void> => {
    switch (request.type) {
      case RequestType.LOGIN: {
        this.handleLogin(request.payload);
        break;
      }
    }
  };

  private handleLogin = (payload: LoginPayload) => {
    const userLoggedInMessage: WebSocketResponseMessage = {
      type: ResponseType.USER_LOGGED,
      payload,
    };

    this.wss.clients.forEach((client) => {
      if (client.user!.id !== payload.id) {
        client.send(JSON.stringify(userLoggedInMessage));
      }
    });
  };
}
