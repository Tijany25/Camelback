import Reveal from './Reveal'

export default function CtaBanner() {
  return (
    <section className="bg-clay px-6 py-20 text-center md:px-12">
      <Reveal>
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <h2 className="mb-3 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-light leading-tight text-white">
            Let&apos;s Build Your
            <br />
            <em className="italic">Dream Outdoor Space</em>
          </h2>
          <p className="mb-10 max-w-xl text-[0.95rem] text-white/85">
            Custom patios, walkways, retaining walls, pavers, and outdoor living features across Scottsdale and the
            Valley. Reach out for a consultation and a tailored estimate.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+14806008011"
              className="bg-white px-8 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-clay transition-colors hover:bg-dusk hover:text-white"
            >
              Call (480) 600-8011
            </a>
            <a
              href="#contact"
              className="border border-white px-8 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-clay"
            >
              Request a Consultation
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
