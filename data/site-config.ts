export const siteConfig = {
  name: "Sooraz Shastri",
  businessName: "Sooraz Shastri — Tantra, Jyotish & Vastu",
  tagline: "Yantra, Mantra & Tantra — Timeless Remedies for Hidden Obstacles",
  description:
    "Sooraz Shastri practices Yantra-Mantra-Tantra alongside Vedic astrology — Vastu-tantra site readings, spirit and negative energy removal, black magic protection, kundli analysis, numerology, and gemstone guidance.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.soorazshastri.com",
  email: "bhaskargems.astropoint@gmail.com",
  phone: "+91 93044 28666",
  phoneHref: "+919304428666",
  address: {
    line1: "B-8 City Plaza Mall, Near Howrah Motor",
    city: "Dhanbad",
    state: "Jharkhand",
    postalCode: "826001",
    country: "India",
  },
  hours: [
    { days: "Monday – Saturday", time: "10:00 AM – 7:00 PM IST" },
    { days: "Sunday", time: "By appointment only" },
  ],
  socials: {
    instagram: "https://www.instagram.com/soorazshastri",
    facebook: "https://www.facebook.com/soorazshastri",
    youtube: "https://www.youtube.com/@soorazshastri",
  },
  foundedYear: 2007,
  yearsOfExperience: 18,
  consultationsGiven: "15,000+",
} as const

export type SiteConfig = typeof siteConfig
