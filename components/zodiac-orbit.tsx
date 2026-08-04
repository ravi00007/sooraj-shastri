"use client"

import MarqueeAlongSvgPath from "@/components/ui/marquee-along-svg-path"

const path =
  "M1 209.434C58.5872 255.935 387.926 325.938 482.583 209.434C600.905 63.8051 525.516 -43.2211 427.332 19.9613C329.149 83.1436 352.902 242.723 515.041 267.302C644.752 286.966 943.56 181.94 995 156.5"

const zodiacSigns = [
  { glyph: "♈", name: "Aries" },
  { glyph: "♉", name: "Taurus" },
  { glyph: "♊", name: "Gemini" },
  { glyph: "♋", name: "Cancer" },
  { glyph: "♌", name: "Leo" },
  { glyph: "♍", name: "Virgo" },
  { glyph: "♎", name: "Libra" },
  { glyph: "♏", name: "Scorpio" },
  { glyph: "♐", name: "Sagittarius" },
  { glyph: "♑", name: "Capricorn" },
  { glyph: "♒", name: "Aquarius" },
  { glyph: "♓", name: "Pisces" },
]

export function ZodiacOrbit() {
  return (
    <div
      className="h-[220px] w-full text-primary/25 sm:h-[280px]"
      aria-hidden="true"
    >
      <MarqueeAlongSvgPath
        path={path}
        viewBox="0 0 996 330"
        baseVelocity={4}
        slowdownOnHover
        showPath
        repeat={1}
        className="h-full w-full"
        responsive
      >
        {zodiacSigns.map((sign) => (
          <div
            key={sign.name}
            className="flex size-10 items-center justify-center rounded-full border border-primary/30 bg-card text-lg text-primary shadow-sm sm:size-12 sm:text-xl"
          >
            {sign.glyph}
          </div>
        ))}
      </MarqueeAlongSvgPath>
    </div>
  )
}
