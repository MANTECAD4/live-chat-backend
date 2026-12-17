import { Request, Response } from "express";

import { CustomError } from "@/domain/errors/custom-error";
import { GetMeInfoUserCase } from "@/application/use-cases/restful/auth/get-me-info.use-case";
import { getAuth } from "@clerk/express";

export class AuthController {
  constructor(private readonly getMeInfoUseCase: GetMeInfoUserCase) {}

  public getMeInfo = async (req: Request, res: Response) => {
    try {
      const { userId } = getAuth(req);

      const result = await this.getMeInfoUseCase.execute(userId!);
      return res.json({ ...result });
    } catch (error) {
      return CustomError.handleError(error, req, res);
    }
  };
}
