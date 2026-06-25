import { PhoneCall, PencilRuler, Hammer } from 'lucide-react'
import Reveal from './Reveal'

const steps = [
  {
    num: 'I',
    icon: PhoneCall,
    title: 'Consultation',
    body: 'We start with a conversation about your vision, your property, and how you want to use your outdoor space — then visit the site to take it all in.',
  },
  {
    num: 'II',
    icon: PencilRuler,
    title: 'Design & Estimate',
    body: 'We craft a design tailored to your home and provide a clear, detailed estimate — so you know exactly what your finished retreat will look like and cost.',
  },
  {
    num: 'III',
    icon: Hammer,
    title: 'Expert Installation',
    body: 'Our skilled crew brings the design to life with precision craftsmanship, premium materials, and meticulous attention to every detail.',
  },
]

export default function Philosophy() {
  return (
    <section className="bg-dusk py-24 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <Reveal>
          <p className="eyebrow mb-4 text-clay">How We Work</p>
          <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.15] text-white">
            From First Concept to
            <br />
            <em className="italic text-clay">Finished Retreat</em>
          </h2>
          <div className="my-8 h-px w-10 bg-clay" />
          <p className="max-w-xl text-[1rem] leading-[1.8] text-white/65">
            A thoughtful, transparent process that takes the guesswork out of your project — and delivers an outdoor
            space designed and built to a luxury standard.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((c, i) => (
            <Reveal key={c.num} delay={i * 0.1}>
              <div className="h-full rounded-xl border border-white/10 bg-white/5 p-8 transition-colors hover:border-clay/40">
                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-clay text-white">
                    <c.icon size={22} strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-4xl font-light leading-none text-clay/40">{c.num}</span>
                </div>
                <h4 className="mb-3 font-display text-2xl font-normal text-white">{c.title}</h4>
                <p className="text-[0.95rem] leading-[1.75] text-white/60">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
