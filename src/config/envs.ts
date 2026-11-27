import "dotenv/config";
import { get } from "env-var";

export const getEnvs = () => ({
  PORT: get("PORT").required().asPortNumber(),
  // PORT: get('PORT').required().asPortNumber(),
});
