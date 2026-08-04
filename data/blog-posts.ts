export interface BlogPost {
  slug: string
  title: string
  description: string
  excerpt: string
  publishedAt: string
  updatedAt?: string
  author: string
  category: string
  coverImageUrl: string
  tags: string[]
  readingTimeMinutes: number
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-a-kundli",
    title: "What Is a Kundli and Why Does It Matter?",
    description:
      "A plain-language guide to what a Vedic birth chart (kundli) actually shows, how it's calculated, and why accurate birth time matters.",
    excerpt:
      "A kundli is more than a chart of symbols — it's a map of planetary positions at the exact moment you were born, and it's the foundation of every reading that follows.",
    publishedAt: "2026-01-12",
    author: "Sooraz Shastri",
    category: "Fundamentals",
    coverImageUrl:
      "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=1200&h=630&fit=crop&q=80",
    tags: ["kundli", "birth chart", "jyotish basics"],
    readingTimeMinutes: 6,
  },
  {
    slug: "mangal-dosha-myths-and-remedies",
    title: "Understanding Mangal Dosha: Myths and Remedies",
    description:
      "What Mangal Dosha actually means in a birth chart, why it's often over-diagnosed, and the remedies that genuinely help when it's present.",
    excerpt:
      "Mangal Dosha is one of the most misunderstood terms in Vedic astrology — often used to frighten rather than inform. Here's what it actually means.",
    publishedAt: "2026-01-26",
    author: "Sooraz Shastri",
    category: "Doshas & Remedies",
    coverImageUrl:
      "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1200&h=630&fit=crop&q=80",
    tags: ["mangal dosha", "remedies", "marriage matching"],
    readingTimeMinutes: 7,
  },
  {
    slug: "gun-milan-explained",
    title: "Gun Milan Explained: The 8 Kootas of Vedic Matchmaking",
    description:
      "A breakdown of the Ashtakoot gun milan system used in Vedic marriage matching — what each of the eight kootas measures and how the 36-point score is calculated.",
    excerpt:
      "A gun milan score is often reduced to a single number out of 36 — but each of the eight kootas behind that number measures something specific about compatibility.",
    publishedAt: "2026-02-09",
    author: "Sooraz Shastri",
    category: "Marriage & Matching",
    coverImageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=630&fit=crop&q=80",
    tags: ["gun milan", "ashtakoot", "marriage matching"],
    readingTimeMinutes: 8,
  },
  {
    slug: "choosing-an-auspicious-wedding-muhurat",
    title: "How to Choose an Auspicious Muhurat for Your Wedding",
    description:
      "What goes into selecting a wedding muhurat — tithi, nakshatra, and personal chart considerations — and common mistakes families make when picking a date.",
    excerpt:
      "A good wedding muhurat isn't just a date off the panchang — it's chosen against both partners' charts. Here's what an astrologer actually checks.",
    publishedAt: "2026-02-23",
    author: "Sooraz Shastri",
    category: "Muhurat & Timing",
    coverImageUrl:
      "https://images.unsplash.com/photo-1519167758481-83f29c8ae8e0?w=1200&h=630&fit=crop&q=80",
    tags: ["muhurat", "wedding planning", "panchang"],
    readingTimeMinutes: 6,
  },
  {
    slug: "power-of-gemstones-in-vedic-astrology",
    title: "The Power of Gemstones in Vedic Astrology",
    description:
      "How gemstones are used to strengthen or balance planetary influence in Vedic astrology, and why not every chart calls for one.",
    excerpt:
      "Gemstone therapy is one of the most requested — and most misapplied — remedies in Vedic astrology. Here's how to think about it correctly.",
    publishedAt: "2026-03-09",
    author: "Sooraz Shastri",
    category: "Remedies",
    coverImageUrl:
      "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=1200&h=630&fit=crop&q=80",
    tags: ["gemstones", "remedies", "planetary strength"],
    readingTimeMinutes: 7,
  },
  {
    slug: "nakshatras-101",
    title: "Nakshatras 101: The 27 Lunar Mansions",
    description:
      "An introduction to the 27 nakshatras of Vedic astrology, how they differ from the twelve zodiac signs, and why they matter for personality and timing.",
    excerpt:
      "Western astrology stops at twelve signs. Vedic astrology adds a finer layer: 27 nakshatras, each shaping personality and timing in a distinct way.",
    publishedAt: "2026-03-23",
    author: "Sooraz Shastri",
    category: "Fundamentals",
    coverImageUrl:
      "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?w=1200&h=630&fit=crop&q=80",
    tags: ["nakshatras", "jyotish basics", "moon sign"],
    readingTimeMinutes: 9,
  },
  {
    slug: "vastu-tantra-site-reading",
    title: "Vastu Meets Tantra: How a Site Reading Uncovers What a Floor Plan Can't",
    description:
      "Why some property issues need an on-site tantric reading rather than a remote Vastu review of a floor plan, and what that visit actually involves.",
    excerpt:
      "A floor plan tells you about layout and direction. It can't tell you what a piece of land has been through — and sometimes that's exactly what matters.",
    publishedAt: "2026-04-06",
    author: "Sooraz Shastri",
    category: "Vastu & Tantra",
    coverImageUrl:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&h=630&fit=crop&q=80",
    tags: ["vastu", "tantra", "site reading"],
    readingTimeMinutes: 7,
  },
  {
    slug: "understanding-bhoot-pret-baadha",
    title: "Understanding Bhoot-Pret Baadha: Signs, Causes, and Remedies",
    description:
      "A grounded look at bhoot-pret baadha (spirit disturbance) in tantra tradition — what signs actually warrant assessment, and why a proper reading matters before any remedy.",
    excerpt:
      "Not every unexplained illness or disturbed home is a spirit disturbance — but when it genuinely is, tantra tradition has a specific way of confirming it.",
    publishedAt: "2026-04-20",
    author: "Sooraz Shastri",
    category: "Remedies",
    coverImageUrl:
      "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=1200&h=630&fit=crop&q=80",
    tags: ["bhoot-pret baadha", "tantra", "remedies"],
    readingTimeMinutes: 8,
  },
]

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}

export function getAllBlogSlugs() {
  return blogPosts.map((post) => post.slug)
}
