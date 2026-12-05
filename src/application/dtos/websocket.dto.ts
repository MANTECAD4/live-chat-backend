import { User } from "@/domain/entities/user.entity";
import z from "zod";

export type WebSocketPayload = Pick<User, "id" | "name" | "email">;
//! REQUESTS
export enum RequestType {
  LOGIN = "LOGIN",
}

export const LoginPayloadSchema = z.object({ id: z.uuid(), name: z.string() });

export const WebSocketRequestSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal(RequestType.LOGIN),
    payload: LoginPayloadSchema,
  }),
]);

export type WebSocketRequest = z.infer<typeof WebSocketRequestSchema>;
export type LoginPayload = z.infer<typeof LoginPayloadSchema>;
//! RESPONSES
export enum ResponseType {
  USER_LOGGED = "USER_LOGGED",
  ERROR = "ERROR",
}

export type WebSocketResponseMessage =
  | {
      type: ResponseType.USER_LOGGED;
      payload: Pick<User, "id" | "name">;
    }
  | { type: ResponseType.ERROR; message: string };

export interface WebSocketResponse {
  personal: WebSocketResponseMessage[];
  broadcast: WebSocketResponseMessage[];
}
