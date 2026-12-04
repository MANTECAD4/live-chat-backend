import { User } from "@/domain/entities/user.entity";
import z from "zod";

export type WebSocketPayload = Pick<User, "id" | "name" | "email">;
//! REQUESTS
export enum RequestType {
  LOGIN_USER = "LOGIN_USER",
}

export const WebSocketRequestSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal(RequestType.LOGIN_USER),
    payload: z.null().optional(),
  }),
]);

export type WebSocketRequest = z.infer<typeof WebSocketRequestSchema>;

//! RESPONSES
export enum ResponseType {
  USER_LOGGED = "USER_LOGGED",
}

export type WebSocketResponseMessage = {
  type: ResponseType.USER_LOGGED;
  payload: Pick<User, "id" | "name" | "email">;
};

export interface WebSocketResponse {
  personal: WebSocketResponseMessage[];
  broadcast: WebSocketResponseMessage[];
}
