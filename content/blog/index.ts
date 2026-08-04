import type { ComponentType } from "react"

import WhatIsAKundli from "./what-is-a-kundli"
import MangalDoshaMythsAndRemedies from "./mangal-dosha-myths-and-remedies"
import GunMilanExplained from "./gun-milan-explained"
import ChoosingAnAuspiciousWeddingMuhurat from "./choosing-an-auspicious-wedding-muhurat"
import PowerOfGemstonesInVedicAstrology from "./power-of-gemstones-in-vedic-astrology"
import Nakshatras101 from "./nakshatras-101"
import VastuTantraSiteReading from "./vastu-tantra-site-reading"
import UnderstandingBhootPretBaadha from "./understanding-bhoot-pret-baadha"

export const blogPostBodies: Record<string, ComponentType> = {
  "what-is-a-kundli": WhatIsAKundli,
  "mangal-dosha-myths-and-remedies": MangalDoshaMythsAndRemedies,
  "gun-milan-explained": GunMilanExplained,
  "choosing-an-auspicious-wedding-muhurat": ChoosingAnAuspiciousWeddingMuhurat,
  "power-of-gemstones-in-vedic-astrology": PowerOfGemstonesInVedicAstrology,
  "nakshatras-101": Nakshatras101,
  "vastu-tantra-site-reading": VastuTantraSiteReading,
  "understanding-bhoot-pret-baadha": UnderstandingBhootPretBaadha,
}
