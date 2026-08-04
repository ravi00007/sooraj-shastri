import type { ContactFormValues } from "@/lib/validations/contact"

/**
 * Sends the contact form submission to the business inbox.
 *
 * No email provider is configured yet. When RESEND_API_KEY is set, this
 * should be wired up to Resend (`npm i resend`) using CONTACT_TO_EMAIL /
 * CONTACT_FROM_EMAIL from the environment. Until then, submissions are
 * logged server-side so the full form flow can be tested end-to-end
 * without real credentials.
 */
export async function sendContactEmail(
  data: Omit<ContactFormValues, "website">
): Promise<{ success: boolean }> {
  if (!process.env.RESEND_API_KEY) {
    console.log("[contact] RESEND_API_KEY not set — logging submission instead of sending email:", data)
    return { success: true }
  }

  // TODO: integrate a real email provider (e.g. Resend) once
  // RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL are configured.
  console.log("[contact] RESEND_API_KEY is set but email sending is not yet implemented:", data)
  return { success: true }
}
