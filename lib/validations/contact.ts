import { z } from "zod"

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[\d+\-()\s]{7,20}$/, "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  serviceInterest: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few more details (at least 10 characters).")
    .max(2000, "Message is too long."),
  // Honeypot field — real users never fill this in.
  website: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>
