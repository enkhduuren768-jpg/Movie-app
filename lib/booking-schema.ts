import { z } from "zod";

export const bookingSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name."),
  phone: z.string().regex(/^\d{8}$/, "Enter your 8-digit phone number."),
});