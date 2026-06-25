import { Star, Quote } from 'lucide-react'
import { REVIEWS } from '@/lib/site'
import Reveal from './Reveal'

export default function Reviews() {
  return (
    <section id="reviews" className="bg-sand py-24 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-4 text-clay">What Clients Say</p>
            <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.15] text-dusk">
              Reviewed &amp; Recommended
              <br />
              <em className="italic text-clay">Across Scottsdale</em>
            </h2>
            <div className="mx-auto my-6 flex items-center justify-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={20} className="fill-clay text-clay" />
              ))}
              <span className="ml-2 text-sm text-stone">5.0 on Google</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-xl border border-mid bg-white p-7 shadow-sm">
                <Quote size={26} className="mb-4 text-clay/30" />
                <div className="mb-3 flex gap-1">
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <Star key={s} size={15} className="fill-clay text-clay" />
                  ))}
                </div>
                <blockquote className="flex-1 text-[0.95rem] leading-[1.8] text-stone">“{r.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-mid pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-clay/10 font-display text-sm font-medium text-clay">
                    {r.name.trim().charAt(0).toUpperCase()}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-dusk">{r.name}</span>
                    <span className="block text-xs text-stone">{r.date ?? 'Google Review'}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 text-center text-sm text-stone">
            <a
              href="https://www.google.com/maps/place/Camelback+Hardscapes"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-clay underline-offset-4 hover:underline"
            >
              Read more reviews on Google →
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
