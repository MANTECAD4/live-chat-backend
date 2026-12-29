import { User } from "@/domain/entities/user.entity";

export enum ResponseType {
  USER_LOGGED = "USER_LOGGED",
  USER_LOGGED_OUT = "USER_LOGGED_OUT",
  USER_REGISTERED = "USER_REGISTERED",
  ALL_USERS = "ALL_USERS",
  ERROR = "ERROR",
}

type UserWithConnectionStatus = User & { isOnline: boolean };

export type WebSocketResponseMessage =
  | {
      type: ResponseType.USER_LOGGED;
      payload: { user: Pick<User, "id" | "displayName"> };
    }
  | {
      type: ResponseType.USER_REGISTERED;
      payload: { user: Omit<User, "clerkUserId" | "deletedAt"> };
    }
  | {
      type: ResponseType.USER_LOGGED_OUT;
      payload: { user: Pick<User, "id" | "displayName"> };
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
