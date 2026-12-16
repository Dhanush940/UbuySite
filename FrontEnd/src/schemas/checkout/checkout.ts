import { z } from "zod";

export const shippingAddressSchema = z.object({
  country: z.string().min(1, "Please select a country"),
  city: z.string().min(1, "Please select a state or city"),
  address1: z.string().min(3, "Street address is required"),
  address2: z.string(),
  zipCode: z
    .string()
    .trim()
    .min(3, "Valid zip/postal code is required")
    .max(12, "Zip/postal code is too long"),
});

export type ShippingAddressFormValues = z.infer<typeof shippingAddressSchema>;
