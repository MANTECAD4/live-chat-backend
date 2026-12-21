import {
  CheckUsernameSchema,
  RegisterUserSchema,
} from "@/application/dtos/user.dtos";
import {
  dataValidationMiddlewareFactory,
  RequestValidationTarget,
} from "@/presentation/rest/shared/dataValidationMiddlewareFactory";

export class UserMiddlewares {
  constructor() {}

  public setMeInfoDataValidation = dataValidationMiddlewareFactory(
    RegisterUserSchema,
    RequestValidationTarget.BODY,
  );

  public checkUsernameDataValidation = dataValidationMiddlewareFactory(
    CheckUsernameSchema,
    RequestValidationTarget.BODY,
  );
}
