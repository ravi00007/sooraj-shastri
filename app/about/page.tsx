import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Flame, BookOpen, Users, Compass } from "lucide-react"

import { SectionHeading } from "@/components/section-heading"
import { TestimonialCard } from "@/components/testimonial-card"
import { JsonLd } from "@/components/json-ld"
import { buttonVariants } from "@/components/ui/button"
import { testimonials } from "@/data/testimonials"
import { siteConfig } from "@/data/site-config"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "About Sooraz Shastri",
  description:
    "Learn about Sooraz Shastri's background, training, and philosophy — a practice combining yantra-mantra-tantra, Jyotish, and Vastu built on honest, proportionate guidance.",
  alternates: { canonical: "/about" },
}

const credentials = [
  {
    icon: Flame,
    title: "Traditional Guru-Shishya training in Tantra & Jyotish",
    description:
      "Studied yantra-mantra-tantra and classical Jyotish under a senior practitioner in Dhanbad for over a decade before consulting independently.",
  },
  {
    icon: BookOpen,
    title: "Deep study of classical texts",
    description:
      "Grounded in tantric sadhana practice and Brihat Parashara Hora Shastra, alongside continuous study of Vastu and remedial technique.",
  },
  {
    icon: Users,
    title: `${siteConfig.consultationsGiven} consultations delivered`,
    description:
      "Clients across India and the broader Indian diaspora, from single site readings to multi-year ongoing guidance.",
  },
  {
    icon: Compass,
    title: "Specialization in site readings & disturbance cases",
    description:
      "Particular focus on Vastu-tantra property inspections, spirit and negative energy assessment, and proportionate remedy planning.",
  },
]

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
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
      name: "About",
      item: `${siteConfig.siteUrl}/about`,
    },
  ],
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">
              About
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
              Sooraz Shastri
            </h1>
            <p className="mt-6 text-base leading-7 text-muted-foreground">
              Sooraz Shastri has practiced yantra-mantra-tantra alongside
              classical Jyotish for over {siteConfig.yearsOfExperience}{" "}
              years, beginning his training under a senior practitioner in
              Dhanbad before establishing an independent practice focused
              on site readings, disturbance cases, and remedial guidance.
            </p>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              His approach treats astrology and tantra as complementary, not
              interchangeable: a kundli reading explains what a chart shows,
              but some problems — a property that never feels right, a
              disturbance that doesn&rsquo;t resolve through ordinary means
              — call for tantric diagnosis and an on-site visit, not a
              remote prediction. Every consultation includes a plain
              explanation of what was found and why a particular remedy is,
              or isn&rsquo;t, recommended.
            </p>
            <Link
              href="/contact"
              className={cn(buttonVariants({ size: "lg" }), "mt-6")}
            >
              Book a Consultation
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl ring-1 ring-foreground/10">
            <Image
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=750&fit=crop&q=80"
              alt="Sooraz Shastri"
              fill
              sizes="(min-width: 768px) 384px, 80vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="border-y border-border/80 bg-secondary/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Background"
            title="Training & experience"
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {credentials.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <item.icon className="size-5" aria-hidden />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Philosophy"
          title="Diagnosis before ritual, always"
          description="Three principles that shape every consultation."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Assess honestly before prescribing
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Not every disturbed home has a spirit behind it, and not every
              setback is black magic. A proper reading — chart, site, or
              both — comes before any remedy is recommended.
            </p>
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Remedies proportionate to the problem
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              A mantra or a simple ritual is recommended before an
              elaborate tantric ceremony — only escalating when a case
              genuinely calls for it.
            </p>
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">
              No fear-based prescriptions
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Doshas, disturbances, and difficult periods are explained
              factually, with a plan — not used to alarm clients into
              unnecessary rituals.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/80 bg-secondary/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Stories"
            title="What clients say"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
