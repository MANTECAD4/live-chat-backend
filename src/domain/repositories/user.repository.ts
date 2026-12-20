import { RegisterDto } from "@/application/dtos/user.dtos";
import { User } from "@/domain/entities/user.entity";

export abstract class UserRepository {
  abstract register: (data: RegisterDto) => Promise<User>;
  abstract getById: (id: string) => Promise<User | null>;
  abstract getByEmail: (email: string) => Promise<User | null>;
  abstract getByExternalId: (id: string) => Promise<User | null>;
  abstract delete: (id: string) => Promise<void>;
}
