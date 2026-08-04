import type { Metadata } from "next"

import { BlogPostCard } from "@/components/blog-post-card"
import { blogPosts } from "@/data/blog-posts"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles on tantra and Jyotish fundamentals — Vastu-tantra site readings, bhoot-pret baadha, kundli reading, gemstones, and nakshatras.",
  alternates: { canonical: "/blog" },
}

export default function BlogIndexPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">
          Blog
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Tantra & Jyotish, Explained
        </h1>
        <p className="mt-6 text-base leading-7 text-muted-foreground">
          Practical articles on site readings, spirit disturbances, kundli
          reading, and the fundamentals of tantra and Jyotish — written to
          be genuinely useful, not vague.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <BlogPostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  )
}
