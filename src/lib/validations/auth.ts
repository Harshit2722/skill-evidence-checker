import {z} from "zod";
import { emailSchema } from "./email";
import { passwordSchema } from "./password";

export const registerSchema = z.object({
    name: z
        .string()
        .regex(/^[\p{L} ]+$/u, "Name can only contain letters and spaces")
        .trim()
        .min(2, "Name must be at least 2 characters long"),

    email: emailSchema,

    password: passwordSchema,
})

export type RegisterFormData = z.infer<typeof registerSchema>;