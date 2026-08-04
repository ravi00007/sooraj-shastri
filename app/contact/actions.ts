"use server"

import { headers } from "next/headers"

import { contactFormSchema } from "@/lib/validations/contact"
import { isRateLimited } from "@/lib/rate-limit"
import { sendContactEmail } from "@/lib/email"

export interface ContactFormState {
  success: boolean
  message?: string
  errors?: Record<string, string[]>
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    serviceInterest: formData.get("serviceInterest"),
    message: formData.get("message"),
    website: formData.get("website"),
  }

  // Honeypot: if a bot filled this hidden field, pretend success without
  // sending anything or revealing that it was detected.
  if (typeof raw.website === "string" && raw.website.length > 0) {
    return { success: true }
  }

  const parsed = contactFormSchema.safeParse(raw)
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the errors below.",
      errors: parsed.error.flatten().fieldErrors,
    }
  }

  const headerList = await headers()
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"

  if (isRateLimited(ip)) {
    return {
      success: false,
      message:
        "You've submitted a few requests recently. Please try again in a little while.",
    }
  }

  const { website, ...data } = parsed.data
  void website // already verified empty by the honeypot check above

  const result = await sendContactEmail(data)

  if (!result.success) {
    return {
      success: false,
      message: "Something went wrong sending your message. Please try again.",
    }
  }

  return {
    success: true,
    message: "Thank you — your message has been sent. We'll be in touch soon.",
  }
}
