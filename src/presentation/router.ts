import { Router } from "express";

export class AppRoutes {
  constructor() {}

  public get routes() {
    const routes = Router();
    routes.use("/", (req, res) => {
      res.json("hi");
    });
    return routes;
  }
}
