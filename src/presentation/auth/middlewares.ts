import { LoginSchema, RegisterSchema } from "@/application/dtos/user.dtos";
import {
  dataValidationMiddlewareFactory,
  RequestValidationTarget,
} from "@/presentation/shared/dataValidationMiddlewareFactory";

export class AuthMiddlewares {
  constructor() {}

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
}
