import { WebSocketServer } from "ws";
import http from "node:http";
import * as cookie from "cookie";
import { TokenProvider } from "@/domain/services/token-provider.service";
import { AccessTokenPayloadSchema } from "@/application/dtos/token.dto";
import { UserRepository } from "../../domain/repositories/user.repository";
import { WebSocketController } from "@/presentation/websockets/controller";
import {
  RequestType,
  WebSocketRequest,
  WebSocketRequestSchema,
} from "@/application/dtos/websocket.dto";
interface Params {
  port: number;
  tokenProvider: TokenProvider;
  userRepository: UserRepository;
}

export type ChatNotifier = (request: WebSocketRequest) => void;

export class AppWebSocketServer {
  private readonly wss: WebSocketServer;
  private readonly server: http.Server = http.createServer();
  private readonly port: number;
  private readonly tokenProvider: TokenProvider;
  private readonly userRepository: UserRepository;
  private readonly controller: WebSocketController;

  constructor(params: Params) {
    const { port, tokenProvider, userRepository } = params;
    this.port = port;
    this.tokenProvider = tokenProvider;
    this.userRepository = userRepository;
    this.wss = new WebSocketServer({ noServer: true });
    this.controller = new WebSocketController(this.wss);
    this.setWebSocketAuthentication();
    this.configureWss();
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

  private configureWss = () => {
    this.wss.on("connection", (ws) => {
      console.log(`User ${ws.user?.name} connected`);
      ws.on("close", () => {
        console.log(`User ${ws.user?.name} disconnected`);
        this.chatNotifier({
          type: RequestType.LOGOUT,
          payload: { id: ws.user!.id, name: ws.user!.name },
        });
      });
      ws.on("message", async (rawRequestMessage: string) => {
        try {
          const request = JSON.parse(rawRequestMessage);
          const { data: checkedRequest, error } =
            WebSocketRequestSchema.safeParse(request);
          if (error) {
            const errorMessage = {
              type: "ERROR",
              message: "Invalid format for request message",
            };
            ws.send(JSON.stringify(errorMessage));
            return;
          }
          await this.controller.handleMessage(checkedRequest);
        } catch (error) {
          const errorMessage = {
            type: "ERROR",
            message: "Something went worng while handling your request",
          };
          ws.send(JSON.stringify(errorMessage));
        }
      });
    });
  };

  public chatNotifier: ChatNotifier = async (request: WebSocketRequest) => {
    await this.controller.handleMessage(request);
  };

  public start = () => {
    this.server.listen(this.port, () => {
      console.log(`WebSocket server listening on port ${this.port}`);
    });
  };
}
