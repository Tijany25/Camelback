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
    default: 'Landscaping in Phoenix, AZ | J&M Landscape Design',
    template: '%s | J&M Landscape Design',
  },
  description: BUSINESS.description,
  keywords: [
    'landscaping Phoenix',
    'pavers Phoenix AZ',
    'turf installation Phoenix',
    'artificial turf Arizona',
    'irrigation repair Phoenix',
    'backyard design Phoenix',
    'sprinkler repair Mesa',
    'yard cleanup Tempe',
  ],
  alternates: { canonical: '/' },
  applicationName: BUSINESS.name,
  authors: [{ name: BUSINESS.name }],
  category: 'Landscaping & Lawn Care',
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: 'J&M Landscape Design — Phoenix Landscaping & Pavers',
    description: 'Pavers, turf, irrigation, backyard design & maintenance across the Phoenix area. Fair pricing, free estimates.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'J&M Landscape Design — Phoenix Landscaping & Pavers',
    description: 'Pavers, turf, irrigation & backyard design across the Phoenix area. Free estimates.',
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
