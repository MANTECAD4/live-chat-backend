import { CustomError, ErrorCodes } from "@/domain/errors/custom-error";
import { getAuth } from "@clerk/express";
import { NextFunction, Request, Response } from "express";

export class AuthMiddlewares {
  constructor() {}

  public validateAccessToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    const { isAuthenticated } = getAuth(req);

    if (!isAuthenticated) {
      const error = CustomError.unauthorized({
        title: "Unauthorized",
        message: "Invalid credentials",
        code: ErrorCodes.UNAUTHORIZED,
        details: null,
      });
      return CustomError.handleError(error, req, res);
    }

    next();
  };
}
