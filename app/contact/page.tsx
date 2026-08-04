import type { Metadata } from "next"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

import { ContactForm } from "@/components/contact-form"
import { JsonLd } from "@/components/json-ld"
import { siteConfig } from "@/data/site-config"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sooraz Shastri to book a consultation — Vastu-tantra site reading, spirit removal, black magic protection, kundli reading, or gemstone guidance.",
  alternates: { canonical: "/contact" },
}

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.siteUrl}/contact` },
  ],
}

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbJsonLd} />

      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">
          Contact
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Book a Consultation
        </h1>
        <p className="mt-6 text-base leading-7 text-muted-foreground">
          Share a few details about what you&rsquo;d like guidance on, and
          we&rsquo;ll follow up to confirm your consultation.
        </p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-8">
          <div className="flex gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Office
              </h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.city}, {siteConfig.address.state}{" "}
                {siteConfig.address.postalCode}
                <br />
                {siteConfig.address.country}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="text-sm font-semibold text-foreground">Phone</h2>
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="mt-1 block text-sm text-muted-foreground hover:text-foreground"
              >
                {siteConfig.phone}
              </a>
            </div>
          </div>

          <div className="flex gap-3">
            <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="text-sm font-semibold text-foreground">Email</h2>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-1 block text-sm text-muted-foreground hover:text-foreground"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="flex gap-3">
            <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Hours
              </h2>
              <ul className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                {siteConfig.hours.map((entry) => (
                  <li key={entry.days}>
                    {entry.days}: {entry.time}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
