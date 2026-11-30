import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import contractJson from "./contract.json" with { type: "json" };
import { getEnvs } from "@/config/envs";
import type { Contract } from "./contract.d.js";

export const contract = contractFromJson<Contract>(contractJson);

const { DATABASE_URL } = getEnvs();
export const db = postgres({
  contract,
  url: DATABASE_URL,
});
