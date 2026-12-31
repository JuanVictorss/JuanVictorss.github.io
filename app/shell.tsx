import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import { content, site } from '@/lib/content'
import type { Lang } from '@/lib/projects'
import './globals.css'

const text = localFont({
  src: './fonts/schibsted-grotesk-latin-wght-normal.woff2',
  weight: '400 900',
  variable: '--font-text',
})

export const viewport: Viewport = { colorScheme: 'light dark' }

export function metadataFor(lang: Lang): Metadata {
  const { title, description } = content[lang].meta
  const path = lang === 'pt' ? '/' : '/en/'
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    icons: { icon: '/icon.svg' },
    alternates: { canonical: path, languages: { 'pt-BR': '/', en: '/en/', 'x-default': '/' } },
    openGraph: {
      title,
      description,
      url: path,
      type: 'website',
      locale: lang === 'pt' ? 'pt_BR' : 'en_US',
      images: [{ url: `/og-${lang}.png`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image' },
  }
}

export function Shell({ lang, children }: { lang: 'pt-BR' | 'en'; children: ReactNode }) {
  return (
    <html lang={lang} className={text.variable} suppressHydrationWarning>
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- precisa bloquear a primeira pintura */}
        <script src="/theme.js" />
      </head>
      <body>{children}</body>
    </html>
  )
}
