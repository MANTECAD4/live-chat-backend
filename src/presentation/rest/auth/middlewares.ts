import { AccessTokenPayloadSchema } from "@/application/dtos/token.dto";
import { LoginSchema, RegisterSchema } from "@/application/dtos/user.dtos";
import { CustomError, ErrorCodes } from "@/domain/errors/custom-error";
import { UserRepository } from "@/domain/repositories/user.repository";
import { TokenProvider } from "@/domain/services/token-provider.service";
import { verifyJwtError } from "@/infraestructure/services/verify-jwt-error.service";
import {
  dataValidationMiddlewareFactory,
  RequestValidationTarget,
} from "@/presentation/rest/shared/dataValidationMiddlewareFactory";
import { NextFunction, Request, Response } from "express";

export class AuthMiddlewares {
  constructor(
    private readonly tokenProvider: TokenProvider,
    private readonly userRepository: UserRepository,
  ) {}

  public registerDataValidation = dataValidationMiddlewareFactory(
    RegisterSchema,
    "Registry failed due to invalid user data",
    RequestValidationTarget.BODY,
  );
  public loginDataValidation = dataValidationMiddlewareFactory(
    LoginSchema,
    "Login failed due to invalid user data",
    RequestValidationTarget.BODY,
  );

  public validateAccessToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const accessToken = req.cookies.accessToken;
      if (!accessToken) {
        const error = CustomError.unauthorized({
          title: "Access denied",
          message: "Missing credentials",
          code: ErrorCodes.UNAUTHORIZED,
          details: null,
        });
        return CustomError.handleError(error, req, res);
      }

      const payload = this.tokenProvider.validate(accessToken);

      const result = AccessTokenPayloadSchema.safeParse(payload);

      if (!result.success) {
        const error = CustomError.unauthorized({
          title: "Access denied",
          message: "Something went wrong with your credentials.",
          code: ErrorCodes.UNAUTHORIZED,
          details: null,
        });
        return CustomError.handleError(error, req, res);
      }

      const existingUser = await this.userRepository.getById(
        result.data.sub.id,
      );

      if (!existingUser) {
        const error = CustomError.unauthorized({
          title: "Access denied",
          message: "User refered in your credentials doesn't exist",
          code: ErrorCodes.UNAUTHORIZED,
          details: null,
        });
        return CustomError.handleError(error, req, res);
      }

      req.user = result.data;
      next();
    } catch (error) {
      if (verifyJwtError(error)) {
        const { message } = error;
        const customErrorInstance = CustomError.unauthorized({
          title: "Access denied",
          message,
          code: ErrorCodes.UNAUTHORIZED,
          details: null,
        });
        return CustomError.handleError(customErrorInstance, req, res);
      }
      return CustomError.handleError(error, req, res);
    }
  };
}
