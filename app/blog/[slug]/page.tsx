import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { Prose } from "@/components/prose"
import { Badge } from "@/components/ui/badge"
import { JsonLd } from "@/components/json-ld"
import { getBlogPostBySlug, getAllBlogSlugs } from "@/data/blog-posts"
import { blogPostBodies } from "@/content/blog"
import { siteConfig } from "@/data/site-config"

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return { title: "Post Not Found" }
  }

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [post.author],
      images: [{ url: post.coverImageUrl }],
    },
  }
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const Body = blogPostBodies[post.slug]

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.siteUrl}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${siteConfig.siteUrl}/blog/${post.slug}`,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: post.coverImageUrl,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt ?? post.publishedAt,
        author: { "@id": `${siteConfig.siteUrl}/#person` },
        publisher: { "@id": `${siteConfig.siteUrl}/#business` },
        mainEntityOfPage: `${siteConfig.siteUrl}/blog/${post.slug}`,
      },
    ],
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <JsonLd data={jsonLd} />

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to Blog
      </Link>

      <div className="mt-6 flex items-center gap-2">
        <Badge variant="secondary">{post.category}</Badge>
        <span className="text-xs text-muted-foreground">
          {post.readingTimeMinutes} min read
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        {post.title}
      </h1>

      <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
        <span>By {post.author}</span>
        <span aria-hidden>&middot;</span>
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      </div>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl">
        <Image
          src={post.coverImageUrl}
          alt=""
          fill
          sizes="(min-width: 1024px) 768px, 100vw"
          className="object-cover"
          priority
        />
      </div>

      <Prose className="mt-8">
        <Body />
      </Prose>

      <div className="mt-10 flex flex-wrap gap-2 border-t border-border/80 pt-6">
        {post.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>
    </article>
  )
}
