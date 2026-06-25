'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { FAQS } from '@/lib/site'
import Reveal from './Reveal'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-[860px] px-6 md:px-12">
        <Reveal>
          <p className="eyebrow mb-4 text-center text-clay">Common Questions</p>
          <h2 className="text-center font-display text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.15] text-dusk">
            Frequently Asked <em className="italic">Questions</em>
          </h2>
          <div className="mx-auto my-8 h-px w-10 bg-clay" />
        </Reveal>

        <div className="mt-10 divide-y divide-mid border-y border-mid">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <h3 className="font-display text-xl font-normal text-dusk">{f.q}</h3>
                    <span className="shrink-0 text-clay">{isOpen ? <Minus size={20} /> : <Plus size={20} />}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-[0.95rem] leading-[1.8] text-stone">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
