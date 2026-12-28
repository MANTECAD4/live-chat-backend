import { User } from "@/domain/entities/user.entity";
import z from "zod";

export type WebSocketPayload = Pick<User, "id" | "displayName" | "email">;
export enum RequestType {
  LOGIN = "LOGIN",
  LOGOUT = "LOGOUT",
  GET_ALL_USERS = "GET_ALL_USERS",
  REGISTER = "REGISTER",
}
export const UserSchema = z.instanceof(User);
export const LoginPayloadSchema = z.object({
  id: z.uuid(),
  displayName: z.string(),
});
export const RegisterPayloadSchema = z.instanceof(User);
export const LogoutPayloadSchema = z.object({
  id: z.uuid(),
  displayName: z.string(),
});
export const GetActiveClientsPayloadSchema = z.object({ id: z.uuid() });

export const WebSocketRequestSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal(RequestType.LOGIN),
    payload: LoginPayloadSchema,
  }),
  z.object({
    type: z.literal(RequestType.REGISTER),
    payload: RegisterPayloadSchema,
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
export type RegisterPayload = z.infer<typeof RegisterPayloadSchema>;
export type LogoutPayload = z.infer<typeof LogoutPayloadSchema>;
export type GetActiveClientsPayload = z.infer<
  typeof GetActiveClientsPayloadSchema
>;
