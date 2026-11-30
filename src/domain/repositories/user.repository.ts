import { UserEntity } from "@/domain/entities/user.entity";

export abstract class UserRepository {
  abstract register: (data: UserEntity) => Promise<UserEntity>;
  abstract getById: (id: string) => Promise<UserEntity | null>;
  abstract getByEmail: (email: string) => Promise<UserEntity | null>;
  abstract delete: (id: string) => Promise<UserEntity | null>;
}
