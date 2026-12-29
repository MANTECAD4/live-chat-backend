import { LogoutPayload } from "@/application/dtos/ws-request.dto";
import {
  ResponseType,
  WebSocketResponseMessage,
} from "@/application/dtos/ws-response.dto";
import { WebSocketRepository } from "@/domain/repositories/websocket.repository";

interface Params {
  webSocketRepository: WebSocketRepository;
}

export class UserLeftUseCase {
  private readonly webSocketRepository: WebSocketRepository;
  constructor(params: Params) {
    const { webSocketRepository } = params;
    this.webSocketRepository = webSocketRepository;
  }

  public execute = async (user: LogoutPayload) => {
    const userLoggedInMessage: WebSocketResponseMessage = {
      type: ResponseType.USER_LOGGED_OUT,
      payload: { user },
    };

    this.webSocketRepository.sendGlobalMessage(
      JSON.stringify(userLoggedInMessage),
      [user.id],
    );

    this.webSocketRepository.deleteClient(user.id);
  };
}
