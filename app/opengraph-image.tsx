import { ImageResponse } from 'next/og'
import { BUSINESS } from '@/lib/site'

export const runtime = 'edge'
export const alt = 'Camelback Hardscapes — Luxury Hardscapes & Landscapes in Scottsdale'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Auto-generated social share / OG image (used by Open Graph + Twitter + JSON-LD). */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0E1E38 0%, #1E4584 55%, #2B5FB0 100%)',
          color: '#FBFCFE',
          fontFamily: 'serif',
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, textTransform: 'uppercase', color: '#AFC7EC' }}>
          Scottsdale · Paradise Valley · Arcadia
        </div>
        <div style={{ fontSize: 82, lineHeight: 1.05, marginTop: 24, fontWeight: 600 }}>
          {BUSINESS.name}
        </div>
        <div style={{ fontSize: 38, marginTop: 20, color: 'rgba(251,252,254,0.9)' }}>
          {BUSINESS.tagline}
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 34,
            fontWeight: 500,
            color: '#AFC7EC',
          }}
        >
          {BUSINESS.phoneDisplay}
        </div>
      </div>
    ),
    size
  )
}
