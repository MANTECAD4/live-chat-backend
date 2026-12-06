import { WebSocketServer } from "ws";
import http from "node:http";
import * as cookie from "cookie";
import { TokenProvider } from "@/domain/services/token-provider.service";
import { AccessTokenPayloadSchema } from "@/application/dtos/token.dto";
import { UserRepository } from "../../domain/repositories/user.repository";
interface Params {
  port: number;
  wss: WebSocketServer;
  tokenProvider: TokenProvider;
  userRepository: UserRepository;
}

export class AppWebSocketServer {
  private readonly wss: WebSocketServer;
  private readonly server: http.Server = http.createServer();
  private readonly port: number;
  private readonly tokenProvider: TokenProvider;
  private readonly userRepository: UserRepository;

  constructor(params: Params) {
    const { port, tokenProvider, userRepository, wss } = params;
    this.port = port;
    this.tokenProvider = tokenProvider;
    this.userRepository = userRepository;
    this.wss = wss;
    this.setWebSocketAuthentication();
  }

  private setWebSocketAuthentication = () => {
    this.server.on("upgrade", (req, socket, head) => {
      this.wss.handleUpgrade(req, socket, head, async (ws) => {
        try {
          if (!req.headers.cookie) {
            socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
            socket.destroy();
            return;
          }

          const { accessToken } = cookie.parseCookie(req.headers.cookie);
          if (!accessToken) {
            socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
            socket.destroy();
            return;
          }

          const payload = this.tokenProvider.validate(accessToken);

          const result = AccessTokenPayloadSchema.safeParse(payload);

          if (!result.success) {
            socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
            socket.destroy();
            return;
          }

          const existingUser = await this.userRepository.getById(
            result.data.sub.id,
          );

          if (!existingUser) {
            socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
            socket.destroy();
            return;
          }

          ws.user = result.data.sub;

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
