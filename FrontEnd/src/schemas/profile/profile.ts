import { z } from "zod";

export const profileInfoSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z
    .string()
    .trim()
    .min(6, "Phone number must be at least 6 digits"),
  password: z.string().min(4, "Enter your current password to confirm changes"),
});

export type ProfileInfoFormValues = z.infer<typeof profileInfoSchema>;

export const addressSchema = z.object({
  country: z.string().min(1, "Please select a country"),
  city: z.string().min(1, "Please select a state or city"),
  address1: z.string().min(3, "Address line 1 is required"),
  address2: z.string(),
  zipCode: z
    .string()
    .trim()
    .min(3, "Valid zip/postal code is required")
    .max(12, "Zip/postal code is too long"),
  addressType: z.string().min(1, "Please select an address type"),
});

export type AddressFormValues = z.infer<typeof addressSchema>;

export const changePasswordSchema = z
  .object({
    oldPassword: z.string().min(4, "Old password is required"),
    newPassword: z
      .string()
      .min(6, "New password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
