import { Router } from "express";
import { UserController } from "./controller";

interface ClassDependencies {
  controller: UserController;
}

export class UserRoutes {
  private readonly controller: UserController;
  constructor({ controller }: ClassDependencies) {
    this.controller = controller;
  }
  public get routes(): Router {
    const router = Router();

    router.get(
      "/me",

      this.controller.getMeInfo,
    );
    router.put("/me", this.controller.setMeInfo);

    return router;
  }
}
