import { GetActiveClientsPayload } from "@/application/dtos/ws-request.dto";
import {
  ResponseType,
  WebSocketResponseMessage,
} from "@/application/dtos/ws-response.dto";
import { UserRepository } from "@/domain/repositories/user.repository";
import { WebSocketRepository } from "@/domain/repositories/websocket.repository";

interface Params {
  webSocketRepository: WebSocketRepository;
  userRepository: UserRepository;
}
export class GetUsersUseCase {
  private readonly webSocketRepository: WebSocketRepository;
  private readonly userRepository: UserRepository;
  constructor(params: Params) {
    const { webSocketRepository, userRepository } = params;
    this.webSocketRepository = webSocketRepository;
    this.userRepository = userRepository;
  }

  public execute = async (payload: GetActiveClientsPayload) => {
    const activeUsers = this.webSocketRepository.getActiveClients();

    const users = await this.userRepository.getAll();

    const usersWithConnectionStatus = users.map((user) => {
      if (activeUsers.includes(user.id)) {
        return { ...user, isOnline: true };
      }
      return { ...user, isOnline: false };
    });

    const activeUsersMessage: WebSocketResponseMessage = {
      type: ResponseType.ALL_USERS,
      payload: { users: usersWithConnectionStatus },
    };

    this.webSocketRepository.sendPersonalMessage(
      JSON.stringify(activeUsersMessage),
      payload.id,
    );
  };
}
