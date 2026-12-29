import { Router } from "express";
import { UserController } from "./controller";
import { UserMiddlewares } from "./middlewares";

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

    router.get("/me", this.controller.getMeInfo);

    router.put(
      "/register",
      [this.userMiddlewares.setMeInfoDataValidation],
      this.controller.register,
    );

    router.post(
      "/check-username",
      [this.userMiddlewares.checkUsernameDataValidation],
      this.controller.checkUsernameAvailability,
    );

    return router;
  }
}
