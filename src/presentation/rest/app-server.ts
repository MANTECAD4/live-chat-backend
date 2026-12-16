import express, { Router } from "express";

import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { clerkMiddleware } from "@clerk/express";

interface Params {
  port: number;
}

export class AppServer {
  public readonly app = express();
  public readonly port: number;

  constructor(params: Params) {
    const { port } = params;
    this.port = port;

    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(
      cors({ origin: ["http://localhost:5173"], credentials: true }),
    );
    this.app.use(morgan("dev"));
    this.app.use(helmet());
    this.app.use(cookieParser());
    this.app.use(clerkMiddleware());
  }

  public setRoutes = (routes: Router) => {
    this.app.use(routes);
  };

  public start = async () => {
    this.app.listen(this.port, () => {
      console.log(`Server listening on port ${this.port}`);
    });
  };
}
