'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  // Transparent over the hero, solid once scrolled.
  const onHero = !scrolled && !open

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-0 z-[200] flex h-[72px] items-center justify-between px-6 transition-colors md:px-12 ${
          scrolled ? 'border-b border-mid bg-white/95 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <a href="#top" className="z-[210] flex items-center gap-2.5 leading-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clay font-display text-sm font-semibold text-white">
            CH
          </span>
          <span>
            <span className={`block font-display text-[1.05rem] font-medium tracking-tight ${onHero ? 'text-white' : 'text-dusk'}`}>
              Camelback Hardscapes
            </span>
            <span className={`block text-[0.58rem] uppercase tracking-[0.22em] ${onHero ? 'text-white/70' : 'text-stone'}`}>
              Scottsdale, Arizona
            </span>
          </span>
        </a>

        <ul className="hidden gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`text-[0.72rem] uppercase tracking-[0.18em] transition-colors hover:text-clay ${
                  onHero ? 'text-white/90' : 'text-dusk'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="tel:+14806008011"
          className={`hidden px-5 py-2.5 text-[0.72rem] uppercase tracking-[0.14em] transition-colors md:inline-block ${
            onHero
              ? 'border border-white/60 text-white hover:bg-white hover:text-dusk'
              : 'bg-clay text-white hover:bg-clay-dark'
          }`}
        >
          (480) 600-8011
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className={`z-[210] p-2 md:hidden ${onHero ? 'text-white' : 'text-dusk'}`}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[190] flex flex-col items-center justify-center bg-white md:hidden"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                className="w-full border-b border-mid py-5 text-center text-[0.8rem] uppercase tracking-[0.25em] text-dusk transition-colors hover:bg-sand hover:text-clay"
              >
                {l.label}
              </motion.a>
            ))}
            <a
              href="tel:+14806008011"
              onClick={() => setOpen(false)}
              className="mt-8 bg-clay px-12 py-4 text-[0.74rem] uppercase tracking-[0.14em] text-white"
            >
              Call (480) 600-8011
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
