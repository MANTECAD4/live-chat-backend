import { definePrismaConfig } from "@prisma/cli-engine";
import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";
import { getEnvs } from "./src/config/envs";

const { DATABASE_URL } = getEnvs();
export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/config/prisma/contract.prisma",
    db: {
      connection: DATABASE_URL,
    },
  }),
});
