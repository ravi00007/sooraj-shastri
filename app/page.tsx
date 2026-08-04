import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CheckCircle2 } from "lucide-react"

import { Hero } from "@/components/hero"
import { SectionHeading } from "@/components/section-heading"
import { ServiceCard } from "@/components/service-card"
import { TestimonialCard } from "@/components/testimonial-card"
import { BlogPostCard } from "@/components/blog-post-card"
import { buttonVariants } from "@/components/ui/button"
import { services } from "@/data/services"
import { testimonials } from "@/data/testimonials"
import { blogPosts } from "@/data/blog-posts"
import { siteConfig } from "@/data/site-config"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Tantra, Jyotish & Vastu Consultations",
  description: siteConfig.description,
  alternates: { canonical: "/" },
}

const valueProps = [
  {
    title: "Astrology and tantra, combined",
    description:
      "Readings grounded in classical Jyotish and yantra-mantra-tantra practice — not generic sun-sign horoscopes or one-size-fits-all rituals.",
  },
  {
    title: "Honest, proportionate guidance",
    description:
      "No fear-based upselling. Remedies, protection rituals, and gemstone recommendations only when the situation genuinely calls for them.",
  },
  {
    title: `${siteConfig.consultationsGiven} consultations`,
    description: `${siteConfig.yearsOfExperience}+ years guiding clients through site disturbances, protection needs, and major life decisions.`,
  },
]

export default function Home() {
  const featuredServices = services.slice(0, 3)
  const featuredTestimonials = testimonials.slice(0, 3)
  const recentPosts = blogPosts.slice(0, 3)

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          {valueProps.map((item) => (
            <div key={item.title} className="flex gap-3">
              <CheckCircle2
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden
              />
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
      </section>

      <section className="border-y border-border/80 bg-secondary/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl ring-1 ring-foreground/10 md:mx-0 mx-auto">
              <Image
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=750&fit=crop&q=80"
                alt="Sooraz Shastri"
                fill
                sizes="(min-width: 768px) 384px, 80vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide text-primary uppercase">
                About Sooraz Shastri
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Guidance rooted in tantra and classical Jyotish, explained
                in plain language
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                For over {siteConfig.yearsOfExperience} years, Sooraz
                Shastri has helped clients across India navigate site
                disturbances, protection concerns, and major life
                decisions through yantra-mantra-tantra and classical
                Jyotish — always with a clear explanation of the reasoning
                behind every reading.
              </p>
              <Link
                href="/about"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "mt-6"
                )}
              >
                Read the full story
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Consultations for every kind of obstacle"
          description="From tantra sadhana and site readings to kundli analysis and gemstone guidance, each consultation is tailored to what you're actually facing."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/services" className={buttonVariants({ size: "lg" })}>
            View All Services
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="border-y border-border/80 bg-secondary/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by clients across India"
            description="A few words from clients who've consulted Sooraz Shastri for site readings, protection, and remedies."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="From the Blog"
          title="Learn the fundamentals of tantra & Jyotish"
          description="Clear, practical articles on site readings, spirit disturbances, kundli reading, and more."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Read the Blog
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="bg-foreground py-16 text-background">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to understand what&rsquo;s really going on?
          </h2>
          <p className="mt-4 text-base leading-7 text-background/80">
            Book a consultation with Sooraz Shastri and get clear,
            proportionate guidance rooted in tantra and classical Jyotish.
          </p>
          <Link
            href="/contact"
            className={cn(buttonVariants({ size: "lg" }), "mt-8")}
          >
            Book a Consultation
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  )
}
