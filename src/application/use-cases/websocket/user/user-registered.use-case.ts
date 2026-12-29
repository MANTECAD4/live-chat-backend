import {
  ResponseType,
  WebSocketResponseMessage,
} from "@/application/dtos/ws-response.dto";
import { User } from "@/domain/entities/user.entity";
import { WebSocketRepository } from "@/domain/repositories/websocket.repository";

interface Params {
  webSocketRepository: WebSocketRepository;
}

export class UserRegisteredUseCase {
  private readonly webSocketRepository: WebSocketRepository;
  constructor(params: Params) {
    const { webSocketRepository } = params;

    this.webSocketRepository = webSocketRepository;
  }

  public execute = async (user: User) => {
    const userRegisteredMessage: WebSocketResponseMessage = {
      type: ResponseType.USER_REGISTERED,
      payload: { user },
    };
    this.webSocketRepository.sendGlobalMessage(
      JSON.stringify(userRegisteredMessage),
      [user.id],
    );
  };
}
