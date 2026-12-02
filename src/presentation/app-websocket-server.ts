import WebSocket, { WebSocketServer } from "ws";

interface Params {
  path: string;
}
export class AppWebSocketServer {
  private readonly wss: WebSocketServer;
  public path: string;
  constructor(params: Params) {
    const { path } = params;
    this.path = path;
    this.wss = new WebSocketServer({ noServer: true, path });
    this.configure();
  }
  private configure = () => {
    console.log("Websocket server initialized...");
    this.wss.on("connection", (ws) => {
      console.log("client connected");
      ws.on("close", () => {
        console.log("client disconnected");
      });
    });
  };

  public get wss_instance() {
    return this.wss;
  }

  public sendEvent = (type: string, payload: any) => {
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ type, payload }));
      }
    });
  };
}
