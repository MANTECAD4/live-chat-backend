import {
  LoginPayload,
  ResponseType,
  WebSocketResponseMessage,
} from "@/application/dtos/websocket.dto";
import { WebSocketRepository } from "@/domain/repositories/websocket.repository";

interface Params {
  webSocketRepository: WebSocketRepository;
}
export class UserLoggedUseCase {
  private readonly webSocketRepository: WebSocketRepository;
  constructor(params: Params) {
    const { webSocketRepository } = params;
    this.webSocketRepository = webSocketRepository;
  }

  public execute = async (payload: LoginPayload) => {
    const userLoggedInMessage: WebSocketResponseMessage = {
      type: ResponseType.USER_LOGGED,
      payload,
    };

    this.webSocketRepository.sendGlobalMessage(
      JSON.stringify(userLoggedInMessage),
      [payload.id],
    );
  };
}
