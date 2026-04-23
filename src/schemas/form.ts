import { z } from "zod";

export const userForm = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Minimum 3 characters")
    .max(20, "Maximum 20 characters"),

  email: z.string().trim().email("Invalid email").max(100),

  phone: z
    .string()
    .trim()
    .regex(/^\d{11}$/, "Phone number must be 11 digits"),
});

export type Form = z.infer<typeof userForm>;
