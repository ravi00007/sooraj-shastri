import Link from "next/link"
import { ArrowRight } from "lucide-react"

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import type { Service } from "@/data/services"

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon

  return (
    <Card id={service.id} className="scroll-mt-24">
      <CardHeader>
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Icon className="size-5" aria-hidden />
        </div>
        <CardTitle className="mt-3 text-lg">{service.title}</CardTitle>
        <CardDescription>{service.summary}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-foreground/80">
          {service.description}
        </p>
        <ul className="mt-4 space-y-1.5">
          {service.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
              {highlight}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <div>
          <span className="text-lg font-semibold text-foreground">
            {service.priceLabel}
          </span>
          <span className="ml-1.5 text-xs text-muted-foreground">
            / {service.duration}
          </span>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Book now
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </CardFooter>
    </Card>
  )
}
