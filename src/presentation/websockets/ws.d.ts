import "ws";
import { WebSocket } from "ws";

declare module "ws" {
  interface WebSocket {
    user: { id: string; clerkUserId: string };
  }
}
