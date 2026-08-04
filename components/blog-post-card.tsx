import Link from "next/link"
import Image from "next/image"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { BlogPost } from "@/data/blog-posts"

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <Card className="group h-full gap-0 py-0">
      <Link href={`/blog/${post.slug}`}>
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={post.coverImageUrl}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <CardContent className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{post.category}</Badge>
          <span className="text-xs text-muted-foreground">
            {post.readingTimeMinutes} min read
          </span>
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
          {post.excerpt}
        </p>
        <time
          dateTime={post.publishedAt}
          className="mt-4 block text-xs text-muted-foreground"
        >
          {formatDate(post.publishedAt)}
        </time>
      </CardContent>
    </Card>
  )
}
