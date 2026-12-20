import { AuthRoutes } from "@/presentation/rest/auth/routes";
import { Router } from "express";

export class AppRoutes {
  constructor(private readonly authRoutes: AuthRoutes) {}

  public get routes() {
    const routes = Router();
    routes.use("/api/auth", this.authRoutes.routes);
    return routes;
  }
}
