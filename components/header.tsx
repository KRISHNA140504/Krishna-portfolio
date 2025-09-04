"use client"
import Link from 'next/link'
import { Github, Linkedin } from 'lucide-react'
import { ThemeToggle } from './theme-toggle'
import { readContent } from '@/lib/content'
import { usePathname } from 'next/navigation'

const nav = [
  { href: '/about', label: 'About' },
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/certifications', label: 'Certifications' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const pathname = usePathname()
  const { about } = readContent()
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-bg/70 border-b border-white/10">
      <div className="container flex h-14 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold" aria-label="Home">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent text-accent-contrast font-bold">KM</span>
          <span className="hidden sm:inline">Krishna Mahajan</span>
        </Link>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={`text-sm hover:text-accent ${pathname === n.href ? 'text-accent' : 'text-muted'}`}>{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={about.social.linkedin || '#'} target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">
            <Linkedin className="hover:text-accent" />
          </a>
          <a href={about.social.github || '#'} target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">
            <Github className="hover:text-accent" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

