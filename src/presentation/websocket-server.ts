import { Server } from "node:http";
import WebSocket, { WebSocketServer as WsServer } from "ws";

interface Params {
  path: string;
  server: Server;
}
export class WebSocketServer {
  private readonly wss: WsServer;
  public path: string;
  constructor(params: Params) {
    const { path, server } = params;
    this.path = path;
    this.wss = new WsServer({ server, path });
  }

  public sendEvent = (type: string, payload: any) => {
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ type, payload }));
      }
    });
  };

  public start = () => {
    console.log(`Websocket server listening on path ${this.path}`);
    this.wss.on("connection", (ws) => {
      console.log("client connected");
      ws.on("close", () => {
        console.log("client disconnected");
      });
    });
  };
}
