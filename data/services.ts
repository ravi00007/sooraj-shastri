import {
  Flame,
  Compass,
  Ghost,
  ShieldOff,
  Sparkles,
  Gem,
  type LucideIcon,
} from "lucide-react"

export interface Service {
  id: string
  title: string
  icon: LucideIcon
  summary: string
  description: string
  priceLabel: string
  priceValue: number
  duration: string
  highlights: string[]
}

export const services: Service[] = [
  {
    id: "tantra-mantra-sadhana",
    title: "Yantra, Mantra & Tantra Sadhana",
    icon: Flame,
    summary:
      "Custom yantra, mantra, and tantric sadhana prescribed for your specific obstacle — not a generic ritual off a shelf.",
    description:
      "Sooraz Shastri's core practice combines classical Jyotish with yantra-mantra-tantra — ritual instruments, sound, and disciplined sadhana used to address obstacles that a chart reading alone can't fully explain. Every prescription is specific to your situation: the right yantra, the correct mantra, and a sadhana practice sized to what you're actually facing.",
    priceLabel: "₹2,500",
    priceValue: 2500,
    duration: "60 minutes",
    highlights: [
      "Diagnosis before prescription — no one-size-fits-all ritual",
      "Custom yantra selection and activation guidance",
      "Mantra sadhana tailored to your obstacle",
      "Follow-up review once the sadhana is underway",
    ],
  },
  {
    id: "vastu-tantra-site-reading",
    title: "Vastu-Tantra Site Reading",
    icon: Compass,
    summary:
      "On-site inspection combining Vastu Shastra with tantric sensing — for land or property where something feels wrong that a floor plan alone can't explain.",
    description:
      "Standard Vastu correction works from a floor plan. This consultation goes further with an on-site visit, reading the property directly — layout, orientation, and the energetic history of the land itself — to identify defects a plan-only review would miss, before prescribing practical corrections and remedies.",
    priceLabel: "₹4,500",
    priceValue: 4500,
    duration: "On-site visit, 2–3 hours",
    highlights: [
      "In-person site visit, not a remote floor-plan review",
      "Reads both structural Vastu and the land's history",
      "Practical corrections prioritized over demolition",
      "Written report with room-by-room and plot-by-plot notes",
    ],
  },
  {
    id: "spirit-negative-energy-removal",
    title: "Bhoot-Pret Baadha Nivaran (Spirit & Negative Energy Removal)",
    icon: Ghost,
    summary:
      "Assessment and remedy for suspected spirit disturbance or negative energy affecting a person or home.",
    description:
      "When unexplained illness, fear, disturbed sleep, or a persistently \"heavy\" feeling in a home doesn't resolve through ordinary means, this consultation assesses whether a genuine disturbance is present and prescribes the appropriate tantric remedy — without exaggerating what an honest reading actually shows.",
    priceLabel: "₹3,500",
    priceValue: 3500,
    duration: "60–90 minutes",
    highlights: [
      "Honest assessment — not every case is what it's assumed to be",
      "Remedy proportionate to what's actually found",
      "Guidance for the affected person and the household",
      "Follow-up available if symptoms persist",
    ],
  },
  {
    id: "black-magic-protection",
    title: "Kaala Jaadu Suraksha (Black Magic Protection & Reversal)",
    icon: ShieldOff,
    summary:
      "Protective and reversal remedies for suspected jaadu-tona, abhichar, or kritya directed at you, your family, or your business.",
    description:
      "For clients concerned about black magic, curses, or hostile tantric practices directed against them, this consultation identifies whether such influence is genuinely present and provides protective and reversal remedies — mantra, yantra, and ritual protection scaled to the situation.",
    priceLabel: "₹4,000",
    priceValue: 4000,
    duration: "60–90 minutes",
    highlights: [
      "Careful assessment before any remedy is prescribed",
      "Protective yantra and mantra guidance",
      "Reversal remedies where genuinely warranted",
      "Ongoing protection plan for family or business",
    ],
  },
  {
    id: "jyotish-kundli-reading",
    title: "Jyotish & Kundli Reading",
    icon: Sparkles,
    summary:
      "A complete Janma Kundli analysis covering career, wealth, health, relationships, and life direction.",
    description:
      "Your kundli is prepared from your exact birth date, time, and place, mapping the position of the nine grahas across the twelve bhavas. Sooraz Shastri reads the dashas, yogas, and planetary strengths in your chart to offer clear, practical guidance — and flags where a tantric remedy, not just a prediction, is what's actually needed.",
    priceLabel: "₹2,100",
    priceValue: 2100,
    duration: "60 minutes",
    highlights: [
      "Detailed Vimshottari Dasha timeline",
      "Career, wealth & health analysis",
      "Yoga and dosha identification",
      "Flags where a tantric remedy is warranted, not just prediction",
    ],
  },
  {
    id: "numerology-gemstone",
    title: "Ank & Ratna Shastra (Numerology & Gemstone Consultation)",
    icon: Gem,
    summary:
      "Numerology-based name and number guidance, paired with chart-based gemstone recommendations when appropriate.",
    description:
      "Numerology guidance for names, business names, and important dates, combined with gemstone recommendations drawn from your chart rather than a generic birthstone table — including which stone, metal, carat weight, and day to begin wearing it, or an honest answer that no gemstone is needed.",
    priceLabel: "₹1,500",
    priceValue: 1500,
    duration: "45 minutes",
    highlights: [
      "Name and number analysis (Ank Shastra)",
      "Chart-based, not generic birthstone advice",
      "Stone, metal & carat weight guidance",
      "Honest guidance when no gemstone is needed",
    ],
  },
]

export function getServiceById(id: string) {
  return services.find((service) => service.id === id)
}
