import z from "zod";

export const TokenTimersSchema = z.object({
  iat: z.number(),
  exp: z.number(),
});
export type TokenTimers = z.infer<typeof TokenTimersSchema>;

export const AccessTokenPayloadSchema = z.object({
  sub: z.object({ id: z.uuidv4(), name: z.string(), email: z.email() }),
  type: z.enum(["access"]),
});

export type AccessTokenPayload = z.infer<typeof AccessTokenPayloadSchema>;
