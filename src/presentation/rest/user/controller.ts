import { Request, Response } from "express";

import { GetMeInfoUserCase } from "@/application/use-cases/restful/user/get-me-info.use-case";
import { getAuth } from "@clerk/express";
import { SetMeInfoUseCase } from "@/application/use-cases/restful/user/set-me-info.use-case";
import {
  CheckUsernameDto,
  RegisterUserDto,
} from "@/application/dtos/user.dtos";
import { CheckUsernameUseCase } from "@/application/use-cases/restful/user/check-username.use-case";

export class UserController {
  constructor(
    private readonly getMeInfoUseCase: GetMeInfoUserCase,
    private readonly setMeInfoUseCase: SetMeInfoUseCase,
    private readonly checkUsernameUseCase: CheckUsernameUseCase,
  ) {}

  public getMeInfo = async (req: Request, res: Response) => {
    const { userId } = getAuth(req);
    const result = await this.getMeInfoUseCase.execute(userId!);
    return res.json({ ...result });
  };

  public setMeInfo = async (req: Request, res: Response) => {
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
  };
  public checkUsernameAvailability = async (req: Request, res: Response) => {
    const submitedData = req.validatedBody;
    const result = await this.checkUsernameUseCase.execute(
      submitedData as CheckUsernameDto,
    );
    return res.json({ ...result });
  };
}
