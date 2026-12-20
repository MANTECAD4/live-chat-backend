import { UserRoutes } from "@/presentation/rest/user/routes";
import { Router } from "express";

export class AppRoutes {
  constructor(private readonly userRoutes: UserRoutes) {}

  public get routes() {
    const routes = Router();
    routes.use("/api/users", this.userRoutes.routes);
    return routes;
  }
}
