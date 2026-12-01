import { Request, Response } from "express";

import { CustomError } from "../../domain/errors/custom-error";
import { RegisterUseCase } from "@/application/use-cases/register.use-case";

export class AuthController {
  constructor(
    private readonly registeUseCase: RegisterUseCase,
    // private readonly loginUseCase: LoginUseCase,
    // private readonly logoutUseCase: LogoutUseCase,
    // private readonly accessTokenDuration: number,
  ) {}

  public register = async (req: Request, res: Response) => {
    try {
      const { email, name, password } = req.body;
      const result = await this.registeUseCase.execute({
        email,
        name,
        password,
      });
      return res.json({ message: "user registered successfully", ...result });
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };
  public login = async (req: Request, res: Response) => {
    try {
      console.log({ req });
      return res.json("register");
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };

  public logout = async (req: Request, res: Response) => {
    try {
      return res.json("logout");
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };
}
