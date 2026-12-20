import { Router } from "express";
import { UserController } from "./controller";
import { UserMiddlewares } from "@/presentation/rest/user/middlewares";

interface ClassDependencies {
  controller: UserController;
  userMiddlewares: UserMiddlewares;
}

export class UserRoutes {
  private readonly controller: UserController;
  private readonly userMiddlewares: UserMiddlewares;
  constructor({ controller, userMiddlewares }: ClassDependencies) {
    this.controller = controller;
    this.userMiddlewares = userMiddlewares;
  }
  public get routes(): Router {
    const router = Router();

    router.get(
      "/me",
      this.userMiddlewares.validateAccessToken,
      this.controller.getMeInfo,
    );

    return router;
  }
}
