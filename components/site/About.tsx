import Reveal from './Reveal'
import SafeImage from './SafeImage'

// ⚠️ Swap for a real Camelback Hardscapes project photo.
const ABOUT_IMG =
  'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1000&q=80'

export default function About() {
  return (
    <section id="about" className="bg-sand py-24 md:py-28">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:gap-24 md:px-12">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-br from-clay via-clay-dark to-dusk">
            <SafeImage src={ABOUT_IMG} alt="Luxury hardscape and outdoor living space by Camelback Hardscapes" className="h-full w-full object-cover" />
            <div className="absolute left-6 top-6 rounded-lg bg-white/95 px-6 py-4 font-display text-[0.85rem] text-dusk shadow-lg backdrop-blur-sm">
              <strong className="block text-[1.6rem] font-light leading-none text-clay">Scottsdale</strong>
              Luxury Hardscapes
              <br />
              &amp; Landscapes
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow mb-4 text-clay">About Camelback Hardscapes</p>
          <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.15] text-dusk">
            Outdoor Spaces, Transformed
            <br />
            <em className="italic text-clay">Into Stunning Retreats</em>
          </h2>
          <div className="my-8 h-px w-10 bg-clay" />
          <p className="max-w-xl text-[1rem] leading-[1.8] text-stone">
            Camelback Hardscapes is a premier hardscape and landscape company based in Scottsdale, Arizona. We
            specialize in transforming outdoor spaces into stunning retreats — custom patios, walkways, retaining
            walls, pavers, and outdoor living features.
          </p>
          <p className="mt-5 max-w-xl text-[1rem] leading-[1.8] text-stone">
            From the first design concept through final installation, our team brings precision craftsmanship and a
            luxury finish to every project — and we keep it looking its best with ongoing landscape maintenance.
          </p>
          <a
            href="#contact"
            className="mt-10 inline-block bg-clay px-8 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-white transition-colors hover:bg-clay-dark"
          >
            Request a Consultation
          </a>
        </Reveal>
      </div>
    </section>
  )
}
