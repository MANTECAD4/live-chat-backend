import { Request, Response } from "express";

import { CustomError } from "../../domain/errors/custom-error";

export class AuthController {
  constructor(
    // private readonly registerUserUseCase: RegisterUserUseCase,
    // private readonly loginUseCase: LoginUseCase,
    // private readonly logoutUseCase: LogoutUseCase,
    // private readonly accessTokenDuration: number,
  ) {}

  public login = async (req: Request, res: Response) => {
    try {
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };
  public register = async (req: Request, res: Response) => {
    try {
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };

  public logout = async (req: Request, res: Response) => {
    try {
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };
}
