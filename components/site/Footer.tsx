const cols = [
  {
    heading: 'Services',
    links: ['Custom Patios', 'Walkways', 'Retaining Walls', 'Pavers & Driveways', 'Outdoor Living', 'Fire Features'],
  },
  {
    heading: 'More',
    links: ['Landscape Design', 'Landscape Maintenance', 'Outdoor Kitchens', 'Lighting', 'Full Renovations'],
  },
  {
    heading: 'Company',
    links: ['About Us', 'Portfolio', 'Reviews', 'Contact'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-dusk text-white/60">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 md:grid-cols-4 md:px-12">
        <div>
          <span className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clay font-display text-sm font-semibold text-white">
              CH
            </span>
            <span className="font-display text-[1.1rem] font-medium tracking-tight text-white">Camelback Hardscapes</span>
          </span>
          <p className="mt-6 max-w-xs text-[0.88rem] leading-[1.8]">
            Premier hardscape &amp; landscape design in Scottsdale, AZ — transforming outdoor spaces into stunning
            retreats.
          </p>
          <address className="mt-5 text-[0.88rem] not-italic leading-[1.8]">
            7135 E Camelback Rd, Ste 230
            <br />
            Scottsdale, AZ 85251
            <br />
            <br />
            <a href="tel:+14806008011" className="text-clay no-underline">
              (480) 600-8011
            </a>
            <br />
            <a href="mailto:info@camelbackhardscapes.com" className="text-white/55 no-underline">
              info@camelbackhardscapes.com
            </a>
          </address>
        </div>

        {cols.map((c) => (
          <div key={c.heading}>
            <h5 className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white">{c.heading}</h5>
            <ul className="space-y-2.5">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#contact" className="text-[0.88rem] text-white/55 no-underline transition-colors hover:text-clay">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-6 text-center sm:flex-row md:px-12">
        <p className="text-[0.8rem] text-white/35">© 2026 Camelback Hardscapes. All rights reserved.</p>
        <div className="flex gap-5">
          {['Instagram', 'Google', 'Facebook'].map((s) => (
            <a key={s} href="#" className="text-[0.7rem] uppercase tracking-[0.12em] text-white/45 no-underline transition-colors hover:text-clay">
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
