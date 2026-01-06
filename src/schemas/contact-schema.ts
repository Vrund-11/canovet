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

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .regex(/^[a-zA-Z\s\.]+$/, "Name can only contain letters, spaces, and dots")
    .refine((val) => !hasRepetitiveChars(val, 4), "Name contains too many repetitive characters"),

  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must be less than 15 digits")
    .regex(/^\+?[\d\s-]+$/, "Invalid phone number format")
    .refine((val) => !hasRepetitiveChars(val.replace(/\D/g, ""), 6), "Invalid phone number (repetitive digits)")
    .refine((val) => !isSequential(val), "Invalid phone number (sequential digits)"),

  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .refine((val) => !hasRepetitiveChars(val, 5), "Subject contains too many repetitive characters"),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .refine((val) => !hasRepetitiveChars(val, 10), "Message contains too many repetitive characters")
    .refine((val) => val.trim().split(/\s+/).length >= 3, "Please provide a more descriptive message"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;