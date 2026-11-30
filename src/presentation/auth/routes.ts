import { Router } from "express";
import { AuthController } from "./controller";

interface ClassDependencies {
  controller: AuthController;
}

export class AuthRoutes {
  private readonly controller: AuthController;
  constructor({ controller }: ClassDependencies) {
    this.controller = controller;
  }
  public get routes(): Router {
    const router = Router();

    router.post("/login", this.controller.login);
    router.post("/register", this.controller.register);

    router.post("/logout", this.controller.logout);

    return router;
  }
}
