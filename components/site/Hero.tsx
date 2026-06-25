'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

// ⚠️ Swap this for a real Camelback Hardscapes hero photo (their best
// backyard / patio shot from Instagram or Google) for maximum impact.
const HERO_IMG =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} id="top" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Full-bleed background image */}
      <motion.div style={{ scale: imgScale }} className="absolute inset-0 bg-gradient-to-br from-clay via-clay-dark to-dusk">
        <img
          src={HERO_IMG}
          alt="Luxury hardscape and outdoor living space by Camelback Hardscapes in Scottsdale"
          className="h-full w-full object-cover"
          onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
        />
      </motion.div>

      {/* Overlays for legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dusk/90 via-dusk/45 to-dusk/65" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-dusk/80 via-transparent to-transparent" />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pt-[72px] md:px-12"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-clay" /> Scottsdale · Paradise Valley · Arcadia
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="max-w-3xl font-display text-[clamp(2.8rem,6vw,5rem)] font-light leading-[1.05] text-white"
        >
          Luxury Hardscapes for
          <br />
          <em className="italic text-white">Exceptional</em> Outdoor Living
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="mb-10 mt-7 max-w-xl text-[1.02rem] leading-[1.8] text-white/85"
        >
          We transform Scottsdale outdoor spaces into stunning retreats — custom patios, walkways, retaining walls,
          pavers, and outdoor living features, crafted with precision and a luxury finish.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#contact"
            className="bg-clay px-9 py-4 text-[0.74rem] uppercase tracking-[0.2em] text-white transition-colors hover:bg-clay-dark"
          >
            Request a Consultation
          </a>
          <a
            href="#portfolio"
            className="border border-white/60 px-9 py-4 text-[0.74rem] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-dusk"
          >
            View Our Work
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[0.6rem] uppercase tracking-[0.3em] text-white/60"
      >
        Scroll
      </motion.div>
    </section>
  )
}
