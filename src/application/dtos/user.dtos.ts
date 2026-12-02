import z from "zod";

export const RegisterSchema = z.object({
  email: z.email(),
  name: z.string(),
  password: z
    .string()
    .trim()
    .min(8)
    .regex(/\d/, { error: "Must contain at least one number" })
    .regex(/[A-Z]/, {
      error: "Must contain at least one upper letter",
    })
    .regex(/[a-z]/, {
      error: "Must contain at least one lower letter",
    })
    .regex(/[^a-zA-Z0-9]/, {
      error: "Must contain at least one special character",
    }),
});

export const LoginSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .trim()
    .min(8)
    .regex(/\d/, { error: "Must contain at least one number" })
    .regex(/[A-Z]/, {
      error: "Must contain at least one upper letter",
    })
    .regex(/[a-z]/, {
      error: "Must contain at least one lower letter",
    })
    .regex(/[^a-zA-Z0-9]/, {
      error: "Must contain at least one special character",
    }),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;
export type LoginDto = z.infer<typeof LoginSchema>;
