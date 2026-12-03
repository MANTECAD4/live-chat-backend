import { User } from "@/domain/entities/user.entity";
import z from "zod";

export type WebSocketPayload = Pick<User, "id" | "name" | "email">;
//! REQUESTS
export enum RequestType {
  REGISTER_USER = "REGISTER_USER",
}

export const WebSocketRequestSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal(RequestType.REGISTER_USER),
    payload: z.object({ user: z.instanceof(User) }),
  }),
]);

export type WebSocketRequest = z.infer<typeof WebSocketRequestSchema>;

//! RESPONSES
export enum ResponseType {
  USER_JOINED = "USER_JOINED",
}

export type WebSocketResponse = {
  type: ResponseType.USER_JOINED;
  payload: Pick<User, "id" | "name" | "email">;
};
