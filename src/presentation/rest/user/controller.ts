import { Request, Response } from "express";

import { CustomError } from "@/domain/errors/custom-error";
import { GetMeInfoUserCase } from "@/application/use-cases/restful/user/get-me-info.use-case";
import { getAuth } from "@clerk/express";
import { SetMeInfoUseCase } from "@/application/use-cases/restful/user/set-me-info.use-case";
import { RegisterUserDto } from "@/application/dtos/user.dtos";

export class UserController {
  constructor(
    private readonly getMeInfoUseCase: GetMeInfoUserCase,
    private readonly setMeInfoUseCase: SetMeInfoUseCase,
  ) {}

  public getMeInfo = async (req: Request, res: Response) => {
    try {
      const { userId } = getAuth(req);
      const result = await this.getMeInfoUseCase.execute(userId!);
      return res.json({ ...result });
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };

  public setMeInfo = async (req: Request, res: Response) => {
    try {
      const { userId } = getAuth(req);
      const submitedData = req.validatedBody!;
      const result = await this.setMeInfoUseCase.execute(
        userId!,
        submitedData as RegisterUserDto,
      );
      return res.json({
        message: "User registered successfully",
        ...result,
      });
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };
}
