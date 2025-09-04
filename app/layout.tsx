import type { Metadata } from 'next'
import './globals.css'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { NProgressProvider } from '@/components/nprogress-provider'
import { ConsentGate } from '@/lib/analytics'
import { getSiteMeta } from '@/lib/site-meta'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = getSiteMeta()

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrains.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <NProgressProvider>
            <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-accent text-accent-contrast px-3 py-2 rounded">Skip to content</a>
            <Header />
            <main id="content" className="min-h-[70vh]">{children}</main>
            <Footer />
            <ConsentGate />
          </NProgressProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

