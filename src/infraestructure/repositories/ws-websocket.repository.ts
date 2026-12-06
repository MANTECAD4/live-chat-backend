import { WebSocketRepository } from "@/domain/repositories/websocket.repository";
import { WebSocketServer } from "ws";

export class WsWebSocketRepository implements WebSocketRepository {
  private readonly wss = new WebSocketServer({ noServer: true });
  get wss_instance() {
    return this.wss;
  }
  public sendGlobalMessage = (message: string, excludedUsers?: string[]) => {
    this.wss.clients.forEach((client) => {
      if (excludedUsers?.includes(client.user!.id)) return;
      client.send(message);
    });
  };
}
