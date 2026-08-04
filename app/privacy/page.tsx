import type { Metadata } from "next"

import { siteConfig } from "@/data/site-config"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.businessName} — how we collect, use, and protect information submitted through this website.`,
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold tracking-wide text-primary uppercase">
        Legal
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last updated: January 1, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-7 text-foreground/85">
        <p>
          This Privacy Policy explains how {siteConfig.businessName}{" "}
          (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects,
          uses, and protects information you provide when you use this
          website or contact us for a consultation.
        </p>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Information We Collect
          </h2>
          <p className="mt-2">
            When you submit the contact form, we collect the information you
            provide directly — your name, email address, phone number (if
            given), service of interest, and message content, which may
            include birth details (date, time, and place) relevant to your
            consultation request.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            How We Use Your Information
          </h2>
          <p className="mt-2">
            Information submitted through the contact form is used solely to
            respond to your inquiry and, if you proceed, to prepare and
            deliver your astrology consultation. We do not sell or rent your
            personal information to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Data Retention
          </h2>
          <p className="mt-2">
            We retain consultation-related information for as long as
            reasonably necessary to provide ongoing guidance and respond to
            follow-up questions, after which it may be deleted upon request.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">Cookies</h2>
          <p className="mt-2">
            This website does not currently use tracking or advertising
            cookies. If analytics or marketing tools are added in the
            future, this policy will be updated accordingly.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Your Rights
          </h2>
          <p className="mt-2">
            You may request access to, correction of, or deletion of your
            personal information at any time by contacting us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-primary underline underline-offset-2"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Contact Us
          </h2>
          <p className="mt-2">
            Questions about this Privacy Policy can be directed to{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-primary underline underline-offset-2"
            >
              {siteConfig.email}
            </a>{" "}
            or {siteConfig.phone}.
          </p>
        </section>
      </div>
    </article>
  )
}
