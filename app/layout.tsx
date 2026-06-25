import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'
import { SITE_URL, BUSINESS } from '@/lib/site'
import StructuredData from '@/components/site/StructuredData'

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const body = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Luxury Hardscapes & Landscapes in Scottsdale, AZ | Camelback Hardscapes',
    template: '%s | Camelback Hardscapes',
  },
  description: BUSINESS.description,
  keywords: [
    'hardscapes Scottsdale',
    'paver patio Scottsdale AZ',
    'retaining walls Paradise Valley',
    'paver driveway Arcadia',
    'outdoor living Scottsdale',
    'landscape design Scottsdale',
    'hardscape contractor Phoenix',
    'travertine patio Arizona',
  ],
  alternates: { canonical: '/' },
  applicationName: BUSINESS.name,
  authors: [{ name: BUSINESS.name }],
  category: 'Hardscaping & Landscape Design',
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: 'Camelback Hardscapes — Luxury Hardscapes & Landscapes in Scottsdale',
    description: 'Custom patios, walkways, retaining walls, pavers & outdoor living features across Scottsdale, Paradise Valley & Arcadia.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Camelback Hardscapes — Luxury Hardscapes & Landscapes',
    description: 'Custom patios, walkways, retaining walls & outdoor living across Scottsdale, AZ.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  )
}
