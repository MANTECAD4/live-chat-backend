import jwt, { TokenExpiredError } from "jsonwebtoken";

import { CustomError, ErrorCodes } from "@/domain/errors/custom-error";
import { TokenProvider } from "@/domain/services/token-provider.service";
import { AccessTokenPayload } from "@/application/dtos/token.dto";
import { verifyJwtError } from "./verify-jwt-error.service";

export class JwtProvider implements TokenProvider {
  constructor(private readonly secret: string) {}

  public generate = (payload: AccessTokenPayload, duration: number): string => {
    const token = jwt.sign(payload, this.secret, {
      expiresIn: 60 * duration,
    });
    return token;
  };

  public validate = (token: string): AccessTokenPayload | null => {
    try {
      const tokenContent = jwt.verify(token, this.secret);
      return tokenContent as unknown as AccessTokenPayload;
    } catch (error) {
      if (!verifyJwtError(error)) {
        throw error;
      }

      const isExpired = error instanceof TokenExpiredError;
      throw CustomError.unauthorized({
        title: "Invalid token",
        message: isExpired ? "Token expired" : "Invalid token",
        code: isExpired ? ErrorCodes.EXPIRED_TOKEN : ErrorCodes.INVALID_TOKEN,
        cause: error,
      });
    }
  };
}
