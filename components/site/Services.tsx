'use client'

import { useState } from 'react'
import { Grid3x3, Footprints, Layers, Construction, Flame, Sprout } from 'lucide-react'
import Reveal from './Reveal'

const tabs = ['Patios', 'Walkways', 'Retaining Walls', 'Pavers & Driveways', 'Outdoor Living', 'Landscaping']

const services = [
  {
    icon: Grid3x3,
    title: 'Custom Patios',
    body: 'Stunning paver and travertine patios designed as the centerpiece of your outdoor living — built level, sealed, and crafted to last through Arizona summers.',
  },
  {
    icon: Footprints,
    title: 'Walkways & Pathways',
    body: 'Elegant walkways and garden paths that tie your landscape together, in natural stone, pavers, or decorative concrete with clean, precise detailing.',
  },
  {
    icon: Layers,
    title: 'Retaining Walls',
    body: 'Engineered retaining and seat walls that manage grade beautifully — adding structure, dimension, and usable space to sloped Scottsdale lots.',
  },
  {
    icon: Construction,
    title: 'Pavers & Driveways',
    body: 'Premium paver driveways and hardscape surfaces that elevate curb appeal and stand up to daily use, installed to exacting standards.',
  },
  {
    icon: Flame,
    title: 'Outdoor Living & Fire Features',
    body: 'Fireplaces, fire pits, BBQ surrounds, and outdoor living spaces that turn your backyard into a true retreat for entertaining year-round.',
  },
]

export default function Services() {
  const [active, setActive] = useState(0)

  return (
    <>
      {/* Tab strip */}
      <div className="no-scrollbar flex overflow-x-auto bg-dusk">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setActive(i)}
            className={`min-w-[150px] flex-1 whitespace-nowrap border-b-2 px-6 py-5 text-[0.7rem] uppercase tracking-[0.16em] transition-colors ${
              active === i
                ? 'border-clay bg-clay/20 text-white'
                : 'border-transparent text-white/50 hover:bg-clay/15 hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Services */}
      <section id="services" className="bg-white py-24 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <Reveal>
            <p className="eyebrow mb-4 text-clay">What We Do</p>
            <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.15] text-dusk">
              Hardscape &amp; Landscape Design
              <br />
              <em className="italic text-clay">Across Every Discipline</em>
            </h2>
            <div className="my-8 h-px w-10 bg-clay" />
            <p className="max-w-xl text-[1rem] leading-[1.8] text-stone">
              From custom paver patios and retaining walls to outdoor living features and full landscape design,
              Camelback Hardscapes transforms Scottsdale outdoor spaces into stunning, lasting retreats.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden rounded-xl bg-mid md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="group flex h-full flex-col bg-white p-10 transition-colors hover:bg-sand md:p-12">
                  <span className="mb-7 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-clay/10 text-clay transition-colors group-hover:bg-clay group-hover:text-white">
                    <s.icon size={26} strokeWidth={1.5} />
                  </span>
                  <h3 className="mb-4 font-display text-2xl font-normal text-dusk">{s.title}</h3>
                  <p className="flex-1 text-[0.95rem] leading-[1.75] text-stone">{s.body}</p>
                  <a
                    href="#contact"
                    className="mt-7 flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-clay"
                  >
                    Request a Consultation
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <div className="flex h-full flex-col justify-between bg-dusk p-10 md:p-12">
                <p className="mb-8 font-display text-[1.3rem] font-light leading-[1.6] text-white/90">
                  &ldquo;We transform outdoor spaces into stunning retreats — designed with intention and built to a
                  luxury standard that lasts.&rdquo;
                </p>
                <div>
                  <p className="mb-7 flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.16em] text-clay">
                    <Sprout size={14} /> Camelback Hardscapes · Scottsdale
                  </p>
                  <a
                    href="#contact"
                    className="inline-block bg-clay px-8 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-white transition-colors hover:bg-clay-dark"
                  >
                    Start Your Project
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
