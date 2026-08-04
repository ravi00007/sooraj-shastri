import Link from "next/link"
import { ArrowRight, Star } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { ZodiacOrbit } from "@/components/zodiac-orbit"
import { siteConfig } from "@/data/site-config"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/60 via-background to-background">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-card px-3 py-1 text-xs font-medium text-primary">
            <Star className="size-3.5 fill-primary" aria-hidden />
            {siteConfig.yearsOfExperience}+ Years in Tantra, Jyotish &
            Vastu Practice
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground text-balance">
            Consult Sooraz Shastri for Vastu-tantra site readings, spirit
            and negative energy removal, black magic protection, kundli
            analysis, numerology, and gemstone guidance — rooted in
            classical tantra and Jyotish tradition, delivered with clear,
            honest explanations.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className={cn(buttonVariants({ size: "lg" }), "px-6")}
            >
              Book a Consultation
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "px-6"
              )}
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
      <ZodiacOrbit />
    </section>
  )
}
