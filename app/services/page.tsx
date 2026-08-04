import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { SectionHeading } from "@/components/section-heading"
import { ServiceCard } from "@/components/service-card"
import { JsonLd } from "@/components/json-ld"
import { buttonVariants } from "@/components/ui/button"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { services } from "@/data/services"
import { siteConfig } from "@/data/site-config"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Tantra, Jyotish & Vastu consultations with Sooraz Shastri — yantra-mantra-tantra sadhana, Vastu-tantra site readings, spirit removal, black magic protection, kundli readings, and gemstone consultations.",
  alternates: { canonical: "/services" },
}

const faqs = [
  {
    question: "Do I need to visit in person, or is online consultation available?",
    answer:
      "Kundli, numerology, and gemstone consultations can be done over video or phone call. Vastu-tantra site readings and disturbance cases require an in-person visit — location isn't a barrier for the rest.",
  },
  {
    question: "Is every disturbed home or run of bad luck actually a spirit or black magic?",
    answer:
      "No, and an honest consultation will tell you when it isn't. Assessment always comes before any remedy is prescribed — not every case is what it's assumed to be.",
  },
  {
    question: "How soon can a site visit be scheduled?",
    answer:
      "Most consultations are scheduled within 3-5 business days of booking. Urgent disturbance cases and property visits are prioritized where possible.",
  },
  {
    question: "Will I be told I need a specific ritual, yantra, or gemstone?",
    answer:
      "Only if your situation genuinely supports it. Many consultations conclude that a simple mantra is sufficient, or that no gemstone is needed at all.",
  },
]

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteConfig.siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${siteConfig.siteUrl}/services`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    ...services.map((service) => ({
      "@type": "Service",
      name: service.title,
      description: service.description,
      provider: { "@id": `${siteConfig.siteUrl}/#business` },
      offers: {
        "@type": "Offer",
        price: service.priceValue,
        priceCurrency: "INR",
      },
    })),
  ],
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd} />

      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">
          Services
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Consultations & Pricing
        </h1>
        <p className="mt-6 text-base leading-7 text-muted-foreground">
          Each consultation begins with an honest assessment — chart,
          site, or both — before any remedy is prescribed, and ends with a
          clear, written summary. Choose the service that fits your
          situation, or book a kundli reading if you&rsquo;re not sure
          where to start.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="border-t border-border/80 bg-secondary/30 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions"
            align="left"
          />
          <Accordion className="mt-8">
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Not sure which service is right for you?
        </h2>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          Reach out and describe what you&rsquo;re looking for guidance on —
          we&rsquo;ll recommend the right consultation.
        </p>
        <Link
          href="/contact"
          className={cn(buttonVariants({ size: "lg" }), "mt-6")}
        >
          Get in Touch
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </section>
    </>
  )
}
