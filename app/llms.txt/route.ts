import { SITE_URL, BUSINESS, FAQS } from '@/lib/site'

export const dynamic = 'force-static'

/**
 * /llms.txt — an emerging convention that gives AI answer engines a clean,
 * authoritative summary of the business to cite from.
 */
export function GET() {
  const body = `# ${BUSINESS.name}

> ${BUSINESS.description}

- Website: ${SITE_URL}
- Phone: ${BUSINESS.phoneDisplay}
- Email: ${BUSINESS.email}
- Address: ${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.region} ${BUSINESS.address.postalCode}
- Founded: ${BUSINESS.founded}
- Price range: ${BUSINESS.priceRange}

## Service area
${BUSINESS.areaServed.join(', ')}.

## Services
${BUSINESS.services.map((s) => `- ${s}`).join('\n')}

## About
${BUSINESS.name} is a reliable, hard-working landscaping crew serving the Greater Phoenix area. The crew handles the whole job start to finish — pavers, turf and sod, irrigation and drip systems, sprinkler repairs, gravel and rock, backyard design, cleanups, concrete pads, fence work, and monthly maintenance. Known for fair pricing, fast scheduling, free estimates, and doing the job right the first time.

## FAQ
${FAQS.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}

## Contact
For a free consultation, visit ${SITE_URL}/#contact or call ${BUSINESS.phoneDisplay}.
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
