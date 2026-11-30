import { db } from "@/config/prisma/db";
import { UserEntity } from "@/domain/entities/user.entity";
import { UserRepository } from "@/domain/repositories/user.repository";

export class PostgresUserRepository implements UserRepository {
  public register = async (data: UserEntity): Promise<UserEntity> => {
    const user = await db.orm.public.User.create(data);
    return UserEntity.getFromObject(user);
  };
  public getById = async (id: string): Promise<UserEntity | null> => {
    const user = await db.orm.public.User.first({ id });
    return user ? UserEntity.getFromObject(user) : null;
  };
  public getByEmail = async (email: string): Promise<UserEntity | null> => {
    const user = await db.orm.public.User.first({ email });
    return user ? UserEntity.getFromObject(user) : null;
  };
  public delete = async (id: string): Promise<UserEntity | null> => {
    const user = await db.orm.public.User.where({ id }).delete();
    return user ? UserEntity.getFromObject(user) : null;
  };
}
