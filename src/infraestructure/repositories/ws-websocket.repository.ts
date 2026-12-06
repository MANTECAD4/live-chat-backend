import { WebSocketRepository } from "@/domain/repositories/websocket.repository";
import { WebSocketServer } from "ws";

export class WsWebSocketRepository implements WebSocketRepository {
  private readonly wss = new WebSocketServer({ noServer: true });
  get wss_instance() {
    return this.wss;
  }
}
