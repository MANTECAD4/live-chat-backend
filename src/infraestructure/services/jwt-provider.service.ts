import jwt, { VerifyErrors } from "jsonwebtoken";

import { CustomError, ErrorCodes } from "../../domain/errors/custom-error";
import { TokenProvider } from "@/domain/services/token-provider.service";
import { AccessTokenPayload } from "@/application/dtos/token.dto";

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
      const { message } = error as VerifyErrors;
      const customErrorInstance = CustomError.unauthorized({
        title: "Invalid token",
        message,
        code: ErrorCodes.INVALID_TOKEN,
        details: null,
      });
      throw customErrorInstance;
    }
  };
}
