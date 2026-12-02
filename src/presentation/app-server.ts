import express, { Router } from "express";

import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import http from "node:http";
import { WebSocketServer } from "ws";
interface Params {
  port: number;
  wss: WebSocketServer;
}

export class AppServer {
  private server: http.Server;
  public readonly app = express();
  public readonly port: number;

  constructor(params: Params) {
    const { port, wss } = params;
    this.port = port;

    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(
      cors({ origin: ["http://localhost:5173"], credentials: true }),
    );
    this.app.use(morgan("dev"));
    this.app.use(helmet());
    this.app.use(cookieParser());
    this.server = http.createServer(this.app);

    this.server.on("upgrade", (req, socket, head) => {
      wss.handleUpgrade(req, socket, head, (ws) => {
        wss.emit("connection", ws, req);
      });
    });
  }

  public setRoutes = (routes: Router) => {
    this.app.use(routes);
  };

  public start = async () => {
    this.server.listen(this.port, () => {
      console.log(`Server listening on port ${this.port}`);
    });
  };
}
