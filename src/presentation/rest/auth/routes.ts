import { Router } from "express";
import { AuthController } from "./controller";
import { AuthMiddlewares } from "@/presentation/rest/auth/middlewares";

interface ClassDependencies {
  controller: AuthController;
  authMiddlewares: AuthMiddlewares;
}

export class AuthRoutes {
  private readonly controller: AuthController;
  private readonly authMiddlewares: AuthMiddlewares;
  constructor({ controller, authMiddlewares }: ClassDependencies) {
    this.controller = controller;
    this.authMiddlewares = authMiddlewares;
  }
  public get routes(): Router {
    const router = Router();

    router.get(
      "/me",
      this.authMiddlewares.validateAccessToken,
      this.controller.getMeInfo,
    );

    return router;
  }
}
