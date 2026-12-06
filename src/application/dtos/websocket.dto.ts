import { User } from "@/domain/entities/user.entity";
import z from "zod";

export type WebSocketPayload = Pick<User, "id" | "name" | "email">;
//! REQUESTS
export enum RequestType {
  LOGIN = "LOGIN",
  LOGOUT = "LOGOUT",
}

export const LoginPayloadSchema = z.object({ id: z.uuid(), name: z.string() });
export const LogoutPayloadSchema = z.object({ id: z.uuid(), name: z.string() });

export const WebSocketRequestSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal(RequestType.LOGIN),
    payload: LoginPayloadSchema,
  }),
  z.object({
    type: z.literal(RequestType.LOGOUT),
    payload: LogoutPayloadSchema,
  }),
]);

export type WebSocketRequest = z.infer<typeof WebSocketRequestSchema>;
export type LoginPayload = z.infer<typeof LoginPayloadSchema>;
export type LogoutPayload = z.infer<typeof LogoutPayloadSchema>;
//! RESPONSES
export enum ResponseType {
  USER_LOGGED = "USER_LOGGED",
  USER_LOGGED_OUT = "USER_LOGGED_OUT",
  ERROR = "ERROR",
}

export type WebSocketResponseMessage =
  | {
      type: ResponseType.USER_LOGGED;
      payload: Pick<User, "id" | "name">;
    }
  | {
      type: ResponseType.USER_LOGGED_OUT;
      payload: Pick<User, "id" | "name">;
    }
  | { type: ResponseType.ERROR; message: string };

export interface WebSocketResponse {
  personal: WebSocketResponseMessage[];
  broadcast: WebSocketResponseMessage[];
}
