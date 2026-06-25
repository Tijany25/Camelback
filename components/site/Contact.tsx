'use client'

import { useState, type FormEvent } from 'react'
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react'
import Reveal from './Reveal'

const services = [
  'Custom Patio',
  'Walkway / Pathway',
  'Retaining Wall',
  'Pavers / Driveway',
  'Outdoor Living / Fire Feature',
  'Landscape Design',
  'Landscape Maintenance',
  'Full Outdoor Renovation',
  'Something Else',
]

const details = [
  { icon: Phone, label: 'Call · Text · DM', value: '(480) 600-8011' },
  { icon: Mail, label: 'Email', value: 'info@camelbackhardscapes.com' },
  { icon: MapPin, label: 'Studio', value: '7135 E Camelback Rd, Ste 230\nScottsdale, AZ 85251' },
  { icon: Clock, label: 'Service Area', value: 'Scottsdale · Paradise Valley · Arcadia\nGreater Phoenix Metro' },
]

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${data.firstName ?? ''} ${data.lastName ?? ''}`.trim(),
          phone: data.phone,
          email: data.email,
          service: data.service,
          notes: `${data.address ? `Property: ${data.address}. ` : ''}${data.message ?? ''}`.trim(),
        }),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-white py-24 md:py-28">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-6 md:grid-cols-2 md:gap-20 md:px-12">
        {/* Info */}
        <Reveal>
          <p className="eyebrow mb-4 text-clay">Get In Touch</p>
          <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.15] text-dusk">
            Tell Us About
            <br />
            <em className="italic text-clay">Your Project</em>
          </h2>
          <div className="my-8 h-px w-10 bg-clay" />
          <p className="mb-10 text-[1rem] leading-[1.8] text-stone">
            Share your vision and we&apos;ll follow up to schedule a consultation and prepare a tailored estimate.
            Prefer to talk now? Call, text, or DM us anytime.
          </p>
          {details.map((d) => (
            <div key={d.label} className="mb-6 flex items-start gap-4">
              <d.icon className="mt-0.5 shrink-0 text-clay" size={18} strokeWidth={1.4} />
              <div className="text-[0.9rem] leading-[1.6] text-stone">
                <strong className="mb-1 block text-[0.68rem] font-medium uppercase tracking-[0.2em] text-dusk">
                  {d.label}
                </strong>
                <span className="whitespace-pre-line">{d.value}</span>
              </div>
            </div>
          ))}
        </Reveal>

        {/* Form */}
        <Reveal delay={0.1}>
          {status === 'sent' ? (
            <div className="flex h-full flex-col items-center justify-center rounded-lg border border-mid bg-sand/40 p-12 text-center">
              <CheckCircle2 className="mb-4 text-clay" size={48} strokeWidth={1.2} />
              <h3 className="mb-2 font-display text-2xl font-normal text-dusk">Thank you!</h3>
              <p className="max-w-xs text-[0.9rem] text-stone">
                We&apos;ll reach out shortly to schedule your consultation. Need us sooner? Call or text (480) 600-8011.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Field name="firstName" label="First Name *" placeholder="James" required />
                <Field name="lastName" label="Last Name *" placeholder="Anderson" required />
              </div>
              <Field name="phone" label="Phone *" type="tel" placeholder="(480) 555-1234" required />
              <Field name="email" label="Email" type="email" placeholder="you@example.com" />
              <Field name="address" label="Property Address / Area" placeholder="Scottsdale, AZ 85251" />
              <div>
                <label className="mb-2 block text-[0.7rem] uppercase tracking-[0.2em] text-stone">
                  What are you interested in? *
                </label>
                <select
                  name="service"
                  required
                  defaultValue=""
                  className="w-full appearance-none border-b border-mid bg-transparent py-3.5 text-[0.95rem] text-dusk outline-none transition-colors focus:border-clay"
                >
                  <option value="" disabled>
                    Select a service…
                  </option>
                  {services.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-[0.7rem] uppercase tracking-[0.2em] text-stone">
                  Tell us about your project
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Describe your space, your vision, timeline, or any questions…"
                  className="w-full resize-y border-b border-mid bg-transparent py-3.5 text-[0.95rem] text-dusk outline-none transition-colors focus:border-clay"
                />
              </div>
              {status === 'error' && (
                <p className="text-sm text-red-600">Something went wrong. Please try again or call us directly.</p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-clay py-4 text-[0.72rem] uppercase tracking-[0.16em] text-white transition-colors hover:bg-clay-dark disabled:opacity-50"
              >
                {status === 'sending' ? 'Sending…' : 'Request a Consultation'}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  name,
  label,
  placeholder,
  type = 'text',
  required,
}: {
  name: string
  label: string
  placeholder?: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label className="mb-2 block text-[0.7rem] uppercase tracking-[0.2em] text-stone">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full border-b border-mid bg-transparent py-3.5 text-[0.95rem] text-dusk outline-none transition-colors placeholder:text-stone/50 focus:border-clay"
      />
    </div>
  )
}
