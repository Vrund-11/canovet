import { z } from "zod";

// Helper to check for repetitive characters (e.g., "aaaaa")
const hasRepetitiveChars = (str: string, count: number) => {
  const regex = new RegExp(`(.)\\1{${count - 1},}`);
  return regex.test(str);
};

// Helper to check for sequential numbers (e.g., "123456")
const isSequential = (str: string) => {
  const clean = str.replace(/\D/g, "");
  const digits = "01234567890123456789";
  return clean.length > 5 && (digits.includes(clean) || digits.split("").reverse().join("").includes(clean));
};

export const partnerSchema = z.object({
  businessName: z
    .string()
    .min(2, "Business name is required")
    .refine((val) => !hasRepetitiveChars(val, 4), "Business name contains too many repetitive characters"),

  ownerName: z
    .string()
    .min(2, "Owner name is required")
    .regex(/^[a-zA-Z\s\.]+$/, "Owner name can only contain letters, spaces, and dots")
    .refine((val) => !hasRepetitiveChars(val, 4), "Owner name contains too many repetitive characters"),

  email: z.string().email("Invalid email address"),

  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must be less than 15 digits")
    .regex(/^\+?[\d\s-]+$/, "Invalid phone number format")
    .refine((val) => !hasRepetitiveChars(val.replace(/\D/g, ""), 6), "Invalid phone number (repetitive digits)")
    .refine((val) => !isSequential(val), "Invalid phone number (sequential digits)"),

  businessType: z.string().min(1, "Please select a business type"),

  city: z
    .string()
    .min(2, "City is required")
    .regex(/^[a-zA-Z\s]+$/, "City name can only contain letters and spaces")
    .refine((val) => !hasRepetitiveChars(val, 4), "City name contains too many repetitive characters"),

  message: z
    .string()
    .optional()
    .refine((val) => !val || !hasRepetitiveChars(val, 10), "Message contains too many repetitive characters")
    .refine((val) => !val || val.trim().split(/\s+/).length >= 2, "Please provide a bit more detail if adding a message"),
});

export type PartnerFormValues = z.infer<typeof partnerSchema>;