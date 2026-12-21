import { JsonWebTokenError, type VerifyErrors } from "jsonwebtoken";

export const verifyJwtError = (error: unknown): error is VerifyErrors => {
  return error instanceof JsonWebTokenError;
};
