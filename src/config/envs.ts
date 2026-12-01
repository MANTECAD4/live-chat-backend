import "dotenv/config";
import { get } from "env-var";

export const getEnvs = () => ({
  PORT: get("PORT").required().asPortNumber(),
  POSTGRES_USER: get("POSTGRES_USER").required().asString(),
  POSTGRES_DB: get("POSTGRES_DB").required().asString(),
  POSTGRES_PORT: get("POSTGRES_PORT").required().asPortNumber(),
  POSTGRES_PASSWORD: get("POSTGRES_PASSWORD").required().asString(),
  POSTGRES_HOST: get("POSTGRES_HOST").required().asString(),
  DATABASE_URL: get("DATABASE_URL").required().asString(),
});
