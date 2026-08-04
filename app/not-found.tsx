import Link from "next/link"
import { Sun, ArrowRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center sm:px-6 lg:px-8">
      <Sun className="size-10 text-primary" aria-hidden />
      <h1 className="mt-6 text-4xl font-semibold tracking-tight">
        This page has drifted out of alignment
      </h1>
      <p className="mt-4 text-base leading-7 text-muted-foreground">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have
        moved. Let&rsquo;s get you back on course.
      </p>
      <Link href="/" className={cn(buttonVariants({ size: "lg" }), "mt-8")}>
        Return Home
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </section>
  )
}
