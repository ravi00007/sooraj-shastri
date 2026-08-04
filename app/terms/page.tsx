import type { Metadata } from "next"

import { siteConfig } from "@/data/site-config"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.businessName} — the terms governing consultations booked through this website.`,
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold tracking-wide text-primary uppercase">
        Legal
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last updated: January 1, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-7 text-foreground/85">
        <p>
          These Terms of Service govern your use of the{" "}
          {siteConfig.businessName} website and any consultations booked
          through it. By submitting the contact form or booking a
          consultation, you agree to the terms below.
        </p>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Nature of Services
          </h2>
          <p className="mt-2">
            Consultations provided by {siteConfig.businessName} are based on
            tantra, Jyotish (Vedic astrology), and Vastu Shastra principles
            and are intended for guidance and informational purposes. They
            are not a substitute for professional medical, legal,
            financial, or psychological advice, and no specific outcome is
            guaranteed.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Booking & Payment
          </h2>
          <p className="mt-2">
            Consultation requests submitted through this website are
            inquiries, not confirmed bookings. We will follow up to confirm
            availability, timing, and payment before a consultation is
            scheduled. Pricing listed on the Services page is subject to
            change without notice.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Cancellations
          </h2>
          <p className="mt-2">
            Please provide at least 24 hours&rsquo; notice to reschedule or
            cancel a confirmed consultation. Late cancellations or no-shows
            may not be eligible for a refund or rescheduling at no charge.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Accuracy of Information
          </h2>
          <p className="mt-2">
            The accuracy of any reading depends on the birth details you
            provide. {siteConfig.businessName} is not responsible for
            inaccurate guidance resulting from incorrect or incomplete birth
            information supplied by the client.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Limitation of Liability
          </h2>
          <p className="mt-2">
            To the fullest extent permitted by law, {siteConfig.businessName}{" "}
            shall not be liable for any indirect, incidental, or
            consequential damages arising from decisions made based on a
            consultation.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Contact Us
          </h2>
          <p className="mt-2">
            Questions about these Terms can be directed to{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-primary underline underline-offset-2"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  )
}
