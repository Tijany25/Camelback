import Reveal from './Reveal'
import SafeImage from './SafeImage'

// ⚠️ Replace these with real Camelback Hardscapes project photos from their
// Instagram (@camelbackhardscapes) or Google profile for the best impression.
const projects = [
  {
    label: 'Custom Paver Patio & Lighting — Paradise Valley',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    grad: 'from-[#3A567E] via-[#22384F] to-[#0E1E38]',
    tall: true,
  },
  {
    label: 'Outdoor Living & Fire Feature — Scottsdale',
    img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80',
    grad: 'from-[#5A6E8C] via-[#33485F] to-[#0E1E38]',
  },
  {
    label: 'Travertine Pool Deck — Arcadia',
    img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
    grad: 'from-[#4A7AAA] via-[#2C5070] to-[#0E1E38]',
  },
  {
    label: 'Retaining Wall & Steps — Phoenix',
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80',
    grad: 'from-[#6B7488] via-[#3E4858] to-[#0E1E38]',
  },
  {
    label: 'Modern Front Yard & Walkway — Scottsdale',
    img: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=800&q=80',
    grad: 'from-[#4F6A8A] via-[#2E435C] to-[#0E1E38]',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow mb-4 text-clay">Our Work</p>
              <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.15] text-dusk">
                Explore Our
                <br />
                <em className="italic text-clay">Signature Projects</em>
              </h2>
            </div>
            <a
              href="#contact"
              className="border border-dusk px-8 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-dusk transition-colors hover:bg-dusk hover:text-white"
            >
              Start Your Project
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.05} className={p.tall ? 'sm:row-span-2' : undefined}>
              <div
                className={`group relative h-full min-h-[240px] overflow-hidden bg-gradient-to-br ${p.grad} ${
                  p.tall ? 'sm:min-h-[492px]' : ''
                }`}
              >
                <SafeImage
                  src={p.img}
                  alt={p.label}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dusk/90 to-transparent px-5 pb-5 pt-10 text-[0.75rem] uppercase tracking-wide text-white">
                  {p.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
