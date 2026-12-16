import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type SignupFormValues = z.infer<typeof signupSchema>;

export const shopLoginSchema = loginSchema;
export type ShopLoginFormValues = LoginFormValues;

export const shopCreateSchema = z.object({
  name: z.string().trim().min(2, "Shop name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  phoneNumber: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .regex(/^\d+$/, "Phone number must contain digits only"),
  address: z.string().trim().min(5, "Address must be at least 5 characters"),
  zipCode: z
    .string()
    .trim()
    .min(3, "Please enter a valid zip code")
    .regex(/^\d+$/, "Zip code must contain digits only"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type ShopCreateFormValues = z.infer<typeof shopCreateSchema>;
