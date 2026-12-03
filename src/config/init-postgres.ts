import "reflect-metadata";

import { DataSource } from "typeorm";
import { User } from "@/domain/entities/user.entity";
import { getEnvs } from "@/config/envs";
import { Group } from "@/domain/entities/group.entity";
import { GroupMessage } from "@/domain/entities/group-message.entity";
import { PrivateMessage } from "@/domain/entities/private-message.entity";

const {
  POSTGRES_DB,
  POSTGRES_HOST,
  POSTGRES_PASSWORD,
  POSTGRES_PORT,
  POSTGRES_USER,
} = getEnvs();
export const AppDataSource = new DataSource({
  type: "postgres",
  host: POSTGRES_HOST,
  port: POSTGRES_PORT,
  username: POSTGRES_USER,
  password: POSTGRES_PASSWORD,
  database: POSTGRES_DB,
  entities: [User, Group, GroupMessage, PrivateMessage],
  synchronize: true,
  logging: false,
});

export const initPostgres = async () => {
  await AppDataSource.initialize();
  console.log("Database is ready for connections...");
};
