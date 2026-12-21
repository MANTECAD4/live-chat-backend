import { CustomError } from "@/domain/errors/custom-error";
import { getAuth } from "@clerk/express";
import { NextFunction, Request, Response } from "express";

export class AuthMiddlewares {
  public validateAccessToken = (
    req: Request,
    _res: Response,
    next: NextFunction,
  ) => {
    const { isAuthenticated } = getAuth(req);

    if (!isAuthenticated) {
      return next(CustomError.unauthorized("Invalid credentials"));
    }

    next();
  };
}
