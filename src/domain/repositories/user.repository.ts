import { RegisterUserDto } from "@/application/dtos/user.dtos";
import { User } from "@/domain/entities/user.entity";

export abstract class UserRepository {
  abstract register: (userId: string, data: RegisterUserDto) => Promise<User>;
  abstract getAll: () => Promise<User[]>;
  abstract getById: (id: string) => Promise<User | null>;
  abstract getByEmail: (email: string) => Promise<User | null>;
  abstract getByExternalId: (id: string) => Promise<User | null>;
  abstract getByUsername: (username: string) => Promise<User | null>;
  abstract delete: (id: string) => Promise<void>;
}
