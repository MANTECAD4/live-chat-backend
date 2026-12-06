import { Request, Response } from "express";

import { CustomError } from "@/domain/errors/custom-error";
import { RegisterUseCase } from "@/application/use-cases/restful/register.use-case";
import { LoginUseCase } from "@/application/use-cases/restful/login.use-case";

export class AuthController {
  constructor(
    private readonly registeUseCase: RegisterUseCase,
    private readonly loginUseCase: LoginUseCase,
    // private readonly logoutUseCase: LogoutUseCase,
    private readonly accessTokenDuration: number,
  ) {}

  public register = async (req: Request, res: Response) => {
    try {
      const { email, name, password } = req.validatedBody!;
      const { accessToken, ...rest } = await this.registeUseCase.execute(
        {
          email,
          name,
          password,
        },
        this.accessTokenDuration,
      );
      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false, // !TODO: Change to true on prod
        sameSite: "none",
        maxAge: this.accessTokenDuration * 60 * 1000,
        path: "/",
      });
      return res.json({ message: "user registered successfully", ...rest });
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };
  public login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.validatedBody!;
      const { accessToken, ...rest } = await this.loginUseCase.execute(
        {
          email,
          password,
        },
        this.accessTokenDuration,
      );
      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false, // !TODO: Change to true on prod
        sameSite: "none",
        maxAge: this.accessTokenDuration * 60 * 1000,
        path: "/",
      });
      return res.json({ message: "User logged successfully", ...rest });
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };

  public logout = async (req: Request, res: Response) => {
    try {
      res.clearCookie("accessToken", {
        path: "/",
      });
      return res.json({ message: "Logout successfull" });
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };
}
