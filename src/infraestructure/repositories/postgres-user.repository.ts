import { AppDataSource } from "@/config/init-postgres";
import { User } from "@/domain/entities/user.entity";
import { UserRepository } from "@/domain/repositories/user.repository";

export class PostgresUserRepository implements UserRepository {
  public register = async (data: User): Promise<User> => {
    await AppDataSource.manager.save(data);

    return data;
  };
  public getById = async (id: string): Promise<User | null> => {
    const user = await AppDataSource.manager.findOneBy(User, { id });
    return user;
  };
  public getByEmail = async (email: string): Promise<User | null> => {
    const user = await AppDataSource.manager.findOneBy(User, { email });
    return user;
  };
  public delete = async (id: string): Promise<void> => {
    await AppDataSource.manager.delete(User, { id });
  };
}
