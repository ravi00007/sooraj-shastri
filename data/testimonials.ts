export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  quote: string
  avatarUrl: string
  service: string
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Vikram Malhotra",
    location: "Delhi",
    rating: 5,
    quote:
      "Our new factory floor had one corner nobody wanted to work near. Sooraz ji visited the site, read it properly, and gave us a specific remedy — not a generic Vastu checklist. The difference was noticeable within weeks.",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=80",
    service: "Vastu-Tantra Site Reading",
  },
  {
    id: "t2",
    name: "Ananya Rao",
    location: "Bengaluru, Karnataka",
    rating: 5,
    quote:
      "My mother had been unwell for months with no medical explanation. Sooraz ji assessed the situation honestly — he didn't jump straight to the most dramatic diagnosis — and the sadhana he prescribed made a real difference.",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&q=80",
    service: "Bhoot-Pret Baadha Nivaran",
  },
  {
    id: "t3",
    name: "Rohan Deshmukh",
    location: "Pune, Maharashtra",
    rating: 5,
    quote:
      "We suspected something malicious behind a run of business losses. Sooraz ji took it seriously without being alarmist, confirmed what was actually going on, and gave us a protection plan that made sense.",
    avatarUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&q=80",
    service: "Kaala Jaadu Suraksha",
  },
  {
    id: "t4",
    name: "Priya Nair",
    location: "Kochi, Kerala",
    rating: 5,
    quote:
      "I've consulted others who recommended an expensive gemstone within five minutes. Sooraz ji looked at my chart properly and told me I didn't need one at all. That honesty earned my trust immediately.",
    avatarUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop&q=80",
    service: "Ank & Ratna Shastra",
  },
  {
    id: "t5",
    name: "Sneha Kulkarni",
    location: "Ahmedabad, Gujarat",
    rating: 4,
    quote:
      "The mantra sadhana I was given was specific and easy to follow — not some vague instruction to 'chant more.' Six months in, I feel noticeably steadier.",
    avatarUrl:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&q=80",
    service: "Yantra, Mantra & Tantra Sadhana",
  },
  {
    id: "t6",
    name: "Arjun Mehta",
    location: "Jaipur, Rajasthan",
    rating: 5,
    quote:
      "Sooraz ji reviewed my kundli in detail before recommending anything and explained the reasoning behind every point. First astrologer who's actually walked me through the 'why.'",
    avatarUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&q=80",
    service: "Jyotish & Kundli Reading",
  },
]
