import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(3, "Product name must be at least 3 characters"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters"),
  category: z.string().min(1, "Please select a category"),
  tags: z.string(),
  originalPrice: z.string(),
  discountPrice: z
    .string()
    .min(1, "Discount price is required")
    .refine((v) => !Number.isNaN(Number(v)) && Number(v) > 0, {
      message: "Discount price must be a positive number",
    }),
  stock: z
    .string()
    .min(1, "Stock is required")
    .refine((v) => !Number.isNaN(Number(v)) && Number(v) >= 0, {
      message: "Stock must be 0 or greater",
    }),
});

export type CreateProductFormValues = z.infer<typeof createProductSchema>;

export const createEventSchema = createProductSchema.extend({
  startDate: z.string().min(1, "Start date is required"),
  finishDate: z.string().min(1, "End date is required"),
});

export type CreateEventFormValues = z.infer<typeof createEventSchema>;

export const createCouponSchema = z.object({
  name: z.string().min(3, "Coupon name must be at least 3 characters"),
  value: z
    .string()
    .min(1, "Discount percentage is required")
    .refine(
      (v) => !Number.isNaN(Number(v)) && Number(v) >= 1 && Number(v) <= 100,
      { message: "Discount percentage must be between 1 and 100" }
    ),
  minAmount: z.string(),
  maxAmount: z.string(),
  selectedProduct: z.string(),
});

export type CreateCouponFormValues = z.infer<typeof createCouponSchema>;

export const shopSettingsSchema = z.object({
  name: z.string().min(2, "Shop name is required"),
  description: z.string(),
  address: z.string().min(3, "Shop address is required"),
  phoneNumber: z.string().min(6, "Phone number is required"),
  zipCode: z.string().min(3, "Zip code is required"),
});

export type ShopSettingsFormValues = z.infer<typeof shopSettingsSchema>;

export const withdrawMethodSchema = z.object({
  bankName: z.string().min(2, "Bank name is required"),
  bankCountry: z.string().min(2, "Bank country is required"),
  bankSwiftCode: z.string().min(4, "SWIFT code is required"),
  bankAccountNumber: z.string().min(4, "Account number is required"),
  bankHolderName: z.string().min(2, "Account holder name is required"),
  bankAddress: z.string().min(3, "Bank address is required"),
});

export type WithdrawMethodFormValues = z.infer<typeof withdrawMethodSchema>;
