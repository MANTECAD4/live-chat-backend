import "dotenv/config";
import { get } from "env-var";

export const getEnvs = () => ({
  PORT: get("PORT").required().asPortNumber(),
  DATABASE_URL: get("DATABASE_URL").required().asString(),
});
