import { RegisterUserDto } from "@/application/dtos/user.dtos";
import { AppDataSource } from "@/config/init-postgres";
import { User } from "@/domain/entities/user.entity";
import { UserRepository } from "@/domain/repositories/user.repository";

export class PostgresUserRepository implements UserRepository {
  public register = async (
    clerkUserId: string,
    data: RegisterUserDto,
  ): Promise<User> => {
    // @ts-expect-error avatarUrl types are not compatible for some reason
    const user = AppDataSource.manager.create(User, { clerkUserId, ...data });
    await AppDataSource.manager.save(user);
    return user;
  };

  public getAll = async (): Promise<User[]> => {
    const users = await AppDataSource.manager.find(User, {
      select: {
        email: true,
        id: true,
        username: true,
        displayName: true,
        avatarUrl: true,
        createdAt: true,
      },
    });
    return users;
  };

  public getById = async (id: string): Promise<User | null> => {
    const user = await AppDataSource.manager.findOneBy(User, { id });
    return user;
  };

  public getByEmail = async (email: string): Promise<User | null> => {
    const user = await AppDataSource.manager.findOneBy(User, { email });
    return user;
  };

  public getByUsername = async (username: string): Promise<User | null> => {
    const user = await AppDataSource.manager.findOneBy(User, { username });
    return user;
  };
  public getByExternalId = async (id: string): Promise<User | null> => {
    const user = await AppDataSource.manager.findOneBy(User, {
      clerkUserId: id,
    });
    return user;
  };

  public delete = async (id: string): Promise<void> => {
    await AppDataSource.getRepository(User)
      .createQueryBuilder()
      .softDelete()
      .where("id = :id", { id })
      .execute();
  };
}
