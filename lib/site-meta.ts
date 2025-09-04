import type { Metadata } from 'next'
import social from '@/content/social.json'

export function getSiteMeta(): Metadata {
  const title = 'Krishna Mahajan — Software • Data • Product'
  const description = 'Portfolio of Krishna Mahajan: projects spanning AI/ML, full‑stack engineering, data analytics, and product.'
  const url = 'https://TODO-VERCEL-URL'
  const image = '/og.svg'
  return {
    metadataBase: new URL(url),
    title,
    description,
    openGraph: { title, description, url, images: [{ url: image, width: 1200, height: 630 }], type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    alternates: { canonical: '/' },
    other: {
      'jsonld:person': JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Krishna Mahajan',
        email: 'km8764@srmist.edu.in',
        sameAs: [social.linkedin || '', social.github || ''].filter(Boolean),
      }),
    },
  }
}

