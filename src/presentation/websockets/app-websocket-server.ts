import { WebSocketServer } from "ws";
import http from "node:http";
import * as cookie from "cookie";
import { verifyToken } from "@clerk/express";
import { UserRepository } from "@/domain/repositories/user.repository";
interface Params {
  port: number;
  wss: WebSocketServer;
  authorizedParties: string[];
  clerkSecret: string;
  userRepository: UserRepository;
}

export class AppWebSocketServer {
  private readonly wss: WebSocketServer;
  private readonly server: http.Server = http.createServer({});
  private readonly userRepository: UserRepository;
  private readonly port: number;
  private readonly clerkSecret: string;
  private readonly authorizedParties: string[];

  constructor(params: Params) {
    const { port, wss, authorizedParties, clerkSecret, userRepository } =
      params;
    this.port = port;
    this.clerkSecret = clerkSecret;
    this.authorizedParties = authorizedParties;
    this.wss = wss;
    this.userRepository = userRepository;
    this.setWebSocketAuthentication();
  }

  private setWebSocketAuthentication = () => {
    this.server.on("upgrade", (req, socket, head) => {
      this.wss.handleUpgrade(req, socket, head, async (ws) => {
        try {
          if (!req.headers.cookie) {
            throw new Error("Missing cookies");
          }

          const { __session: token } = cookie.parseCookie(req.headers.cookie);
          if (!token) {
            throw new Error("Missing session cookie");
          }
          const claims = await verifyToken(token, {
            secretKey: this.clerkSecret,
            authorizedParties: this.authorizedParties,
          });

          const localUser = await this.userRepository.getByExternalId(
            claims.sub,
          );

          if (!localUser) {
            throw new Error("Missing local account");
          }

          ws.user = { clerkUserId: claims.sub, id: localUser.id };

          this.wss.emit("connection", ws, req);
        } catch (error) {
          socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
          socket.destroy();
        }
      });
    });
  };

  public start = () => {
    this.server.listen(this.port, () => {
      console.log(`WebSocket server listening on port ${this.port}`);
    });
  };
}
