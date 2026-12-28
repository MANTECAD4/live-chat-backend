import { WebSocketRepository } from "@/domain/repositories/websocket.repository";
import WebSocket, { WebSocketServer } from "ws";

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

  public sendPersonalMessage = (message: string, userId: string) => {
    this.wss.clients.forEach((ws) => {
      if (ws.user.id === userId) {
        ws.send(message);
      }
    });
  };

  public deleteClient = (id: string) => {
    let client: WebSocket | null = null;
    this.wss.clients.forEach((ws) => {
      if (ws.user.id === id) {
        client = ws;
      }
    });

    if (client) {
      this.wss.clients.delete(client);
    }
  };

  public getActiveClients = (excludedIds?: string[]): string[] => {
    const activeClients = Array.from(this.wss.clients.values()).map(
      (ws) => ws.user.id,
    );

    return excludedIds
      ? activeClients.filter((id) => !excludedIds.includes(id))
      : activeClients;
  };
}
