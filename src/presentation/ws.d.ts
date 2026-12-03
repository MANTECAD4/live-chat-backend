import { WebSocketPayload } from "@/application/dtos/websocket.dto";
import "ws";
import { WebSocket } from "ws";

declare module "ws" {
  interface WebSocket {
    user: WebSocketPayload | undefined;
  }
}
