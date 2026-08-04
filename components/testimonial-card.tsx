import { Star } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import type { Testimonial } from "@/data/testimonials"

export function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial
}) {
  const initials = testimonial.name
    .split(" ")
    .map((part) => part[0])
    .join("")

  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col">
        <div className="flex items-center gap-1" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={
                i < testimonial.rating
                  ? "size-4 fill-primary text-primary"
                  : "size-4 text-muted-foreground/30"
              }
            />
          ))}
          <span className="sr-only">{testimonial.rating} out of 5 stars</span>
        </div>
        <p className="mt-4 flex-1 text-sm leading-6 text-foreground/85">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
        <div className="mt-5 flex items-center gap-3">
          <Avatar size="lg">
            <AvatarImage src={testimonial.avatarUrl} alt="" />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-foreground">
              {testimonial.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {testimonial.location} &middot; {testimonial.service}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
