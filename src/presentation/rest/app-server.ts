import express, { Router } from "express";

import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { clerkMiddleware } from "@clerk/express";
import { AuthMiddlewares } from "@/presentation/auth/middlewares";
import { errorHandler } from "@/presentation/rest/shared/error-handler";

interface Params {
  port: number;
  authMiddlewares: AuthMiddlewares;
}

export class AppServer {
  public readonly app = express();
  public readonly port: number;

  constructor(params: Params) {
    const { port, authMiddlewares } = params;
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
    this.app.use(authMiddlewares.validateAccessToken);
  }

  public setRoutes = (routes: Router) => {
    this.app.use(routes);
    this.app.use(errorHandler);
  };

  public start = async () => {
    this.app.listen(this.port, () => {
      console.log(`Server listening on port ${this.port}`);
    });
  };
}
