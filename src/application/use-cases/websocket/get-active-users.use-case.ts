import {
  GetActiveClientsPayload,
  ResponseType,
  WebSocketResponseMessage,
} from "@/application/dtos/websocket.dto";
import { WebSocketRepository } from "@/domain/repositories/websocket.repository";

interface Params {
  webSocketRepository: WebSocketRepository;
}
export class GetActiveUsersUseCase {
  private readonly webSocketRepository: WebSocketRepository;
  constructor(params: Params) {
    const { webSocketRepository } = params;
    this.webSocketRepository = webSocketRepository;
  }

  public execute = async (payload: GetActiveClientsPayload) => {
    const activeUsers = this.webSocketRepository.getActiveClients([payload.id]);

    const activeUsersMessage: WebSocketResponseMessage = {
      type: ResponseType.ACTIVE_USERS,
      payload: { activeUsers },
    };

    this.webSocketRepository.sendPersonalMessage(
      JSON.stringify(activeUsersMessage),
      payload.id,
    );
  };
}
