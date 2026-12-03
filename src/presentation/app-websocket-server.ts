import WebSocket, { WebSocketServer } from "ws";
import http from "node:http";
import * as cookie from "cookie";
interface Params {
  path: string;
  port: number;
}

export type MessageHandler = (type: string, payload: any) => void;

export class AppWebSocketServer {
  private readonly wss: WebSocketServer;
  private readonly server: http.Server = http.createServer();
  private readonly path: string;
  private readonly port: number;
  constructor(params: Params) {
    const { path, port } = params;
    this.path = path;
    this.port = port;
    this.wss = new WebSocketServer({ noServer: true, path });
    this.configureWss();
    this.configureServer();
  }

  private configureWss = () => {
    this.wss.on("connection", (ws) => {
      console.log("client connected");
      ws.on("close", () => {
        console.log("client disconnected");
      });
    });
  };

  private configureServer = () => {
    this.server.on("upgrade", (req, socket, head) => {
      this.wss.handleUpgrade(req, socket, head, (ws) => {
        if (!req.headers.cookie) {
          socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
          socket.destroy();
          return;
        }
        const { accessToken } = cookie.parseCookie(req.headers.cookie);
        console.log({ accessToken });
        // 3. Rechazar si no está autenticado
        // socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
        // socket.destroy();
        this.wss.emit("connection", ws, req);
      });
    });
  };

  public messageHandler: MessageHandler = (type: string, payload: any) => {
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ type, payload }));
      }
    });
  };

  public start = () => {
    this.server.listen(this.port, () => {
      console.log(
        `WebSocket server listening on port ${this.port} & path ${this.path}`,
      );
    });
  };
}
