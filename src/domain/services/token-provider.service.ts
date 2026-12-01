import { AccessTokenPayload } from "@/application/dtos/token.dto";

export abstract class TokenProvider {
  abstract generate: (payload: AccessTokenPayload, duration: number) => string;
  abstract validate: (token: string) => AccessTokenPayload | null;
}
