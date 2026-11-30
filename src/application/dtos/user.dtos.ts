import z from "zod";

export const RegisterSchema = z.object({
  email: z.email(),
  name: z.string(),
  password: z.string(),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;
