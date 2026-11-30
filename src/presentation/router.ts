import { AuthRoutes } from "@/presentation/auth/routes";
import { Router } from "express";

export class AppRoutes {
  constructor(private readonly authRoutes: AuthRoutes) {}

  public get routes() {
    const routes = Router();
    routes.use("/auth", this.authRoutes.routes);
    return routes;
  }
}
