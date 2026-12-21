import z from "zod";

export const RegisterUserSchema = z.object({
  displayName: z.string(),
  username: z.string(),
  email: z.email(),
  avatarUrl: z.string().optional().nullable(),
});

export const CheckUsernameSchema = z.object({
  username: z.string(),
});

export type RegisterUserDto = z.infer<typeof RegisterUserSchema>;
export type CheckUsernameDto = z.infer<typeof CheckUsernameSchema>;
