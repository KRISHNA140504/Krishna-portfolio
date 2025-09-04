"use client"
import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'
import { readContent } from '@/lib/content'

export function Footer() {
  const year = new Date().getFullYear()
  const { about } = readContent()
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">© {year} Krishna Mahajan</p>
        <nav className="flex items-center gap-4 text-sm" aria-label="Footer">
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/projects" className="hover:underline">Projects</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
          <ThemeToggle />
        </nav>
        <div className="text-sm text-muted">
          <a className="hover:underline" href={about.social.linkedin || '#'} target="_blank" rel="noopener">LinkedIn</a>
          <span className="mx-2">·</span>
          <a className="hover:underline" href={about.social.github || '#'} target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
    </footer>
  )
}

