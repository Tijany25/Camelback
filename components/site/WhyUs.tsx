import { Gem, PencilRuler, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal'

const reasons = [
  {
    icon: Gem,
    title: 'Luxury Craftsmanship',
    body: 'Premium materials and precise, detail-obsessed installation — every patio, wall, and walkway is finished to a standard that elevates your entire property.',
  },
  {
    icon: PencilRuler,
    title: 'Design & Build In-House',
    body: 'We handle design and installation under one roof, so your vision is executed exactly as intended — from the first sketch to the final paver.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted in Scottsdale',
    body: 'A local team transforming outdoor spaces across Scottsdale, Paradise Valley, and Arcadia — with the reviews and results to back it up.',
  },
]

export default function WhyUs() {
  return (
    <section className="bg-sand py-24 md:py-28">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-16 px-6 md:grid-cols-2 md:gap-24 md:px-12">
        <Reveal>
          <p className="eyebrow mb-4 text-clay">Why Camelback</p>
          <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.15] text-dusk">
            Outdoor Living, Built to a
            <br />
            <em className="italic text-clay">Higher Standard</em>
          </h2>
          <div className="my-8 h-px w-10 bg-clay" />
          <p className="max-w-xl text-[1rem] leading-[1.8] text-stone">
            We bring design vision, premium materials, and meticulous craftsmanship to every project — creating outdoor
            retreats that are as enduring as they are beautiful.
          </p>
          <ul className="mt-10">
            {reasons.map((r) => (
              <li key={r.title} className="flex items-start gap-5 border-b border-mid py-6 first:border-t">
                <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-clay/10 text-clay">
                  <r.icon size={20} strokeWidth={1.6} />
                </span>
                <div>
                  <h4 className="mb-1.5 font-display text-lg font-medium text-dusk">{r.title}</h4>
                  <p className="text-[0.92rem] leading-[1.7] text-stone">{r.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-xl bg-dusk p-10 text-white md:p-12">
            <h3 className="mb-5 font-display text-[1.9rem] font-light leading-tight">
              Ready to Transform Your Outdoor Space?
            </h3>
            <p className="mb-4 text-[0.95rem] leading-[1.8] text-white/70">
              Tell us about your project — a new patio, retaining wall, paver driveway, or a full backyard
              transformation — and we&apos;ll set up a consultation to bring your vision to life.
            </p>
            <p className="mb-8 text-[0.95rem] leading-[1.8] text-white/70">
              Call, text, or message us anytime. We&apos;d love to show you what&apos;s possible.
            </p>
            <a
              href="tel:+14806008011"
              className="inline-block bg-clay px-8 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-white transition-colors hover:bg-clay-dark"
            >
              Call (480) 600-8011
            </a>
          </div>
          <div className="mt-1 rounded-xl bg-mid px-10 py-8 md:px-12">
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.18em] text-stone">Studio &amp; Service Area</p>
            <p className="font-display text-[1.1rem] font-medium leading-[1.6] text-dusk">
              7135 E Camelback Rd, Ste 230
              <br />
              Scottsdale, AZ 85251
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
