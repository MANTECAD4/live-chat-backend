import { User } from "@/domain/entities/user.entity";
import z from "zod";

export type WebSocketPayload = Pick<User, "id" | "displayName" | "email">;
//! REQUESTS
export enum RequestType {
  LOGIN = "LOGIN",
  LOGOUT = "LOGOUT",
  GET_ALL_USERS = "GET_ALL_USERS",
}

export const LoginPayloadSchema = z.object({ id: z.uuid(), name: z.string() });
export const LogoutPayloadSchema = z.object({ id: z.uuid(), name: z.string() });
export const GetActiveClientsPayloadSchema = z.object({ id: z.uuid() });

export const WebSocketRequestSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal(RequestType.LOGIN),
    payload: LoginPayloadSchema,
  }),
  z.object({
    type: z.literal(RequestType.LOGOUT),
    payload: LogoutPayloadSchema,
  }),
  z.object({
    type: z.literal(RequestType.GET_ALL_USERS),
    payload: GetActiveClientsPayloadSchema,
  }),
]);

export type WebSocketRequest = z.infer<typeof WebSocketRequestSchema>;
export type LoginPayload = z.infer<typeof LoginPayloadSchema>;
export type LogoutPayload = z.infer<typeof LogoutPayloadSchema>;
export type GetActiveClientsPayload = z.infer<
  typeof GetActiveClientsPayloadSchema
>;
//! RESPONSES
export enum ResponseType {
  USER_LOGGED = "USER_LOGGED",
  USER_LOGGED_OUT = "USER_LOGGED_OUT",
  ALL_USERS = "ALL_USERS",
  ERROR = "ERROR",
}

type UserWithConnectionStatus = User & { isOnline: boolean };

export type WebSocketResponseMessage =
  | {
      type: ResponseType.USER_LOGGED;
      payload: Pick<User, "id" | "displayName">;
    }
  | {
      type: ResponseType.USER_LOGGED_OUT;
      payload: Pick<User, "id" | "displayName">;
    }
  | {
      type: ResponseType.ALL_USERS;
      payload: { users: UserWithConnectionStatus[] };
    }
  | { type: ResponseType.ERROR; message: string };

export interface WebSocketResponse {
  personal: WebSocketResponseMessage[];
  broadcast: WebSocketResponseMessage[];
}
