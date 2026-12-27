import "dotenv/config";
import { get } from "env-var";

export const getEnvs = () => ({
  REST_PORT: get("REST_PORT").required().asPortNumber(),
  WSS_PORT: get("WSS_PORT").required().asPortNumber(),
  AUTHORIZED_PARTIES: get("AUTHORIZED_PARTIES").required().asJsonArray(),

  // CLERK AUTH
  CLERK_PUBLISHABLE_KEY: get("CLERK_PUBLISHABLE_KEY").required().asString(),
  CLERK_SECRET_KEY: get("CLERK_SECRET_KEY").required().asString(),
  // DB
  POSTGRES_USER: get("POSTGRES_USER").required().asString(),
  POSTGRES_DB: get("POSTGRES_DB").required().asString(),
  POSTGRES_PORT: get("POSTGRES_PORT").required().asPortNumber(),
  POSTGRES_PASSWORD: get("POSTGRES_PASSWORD").required().asString(),
  POSTGRES_HOST: get("POSTGRES_HOST").required().asString(),
  DATABASE_URL: get("DATABASE_URL").required().asString(),
});
