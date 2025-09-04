"use client"
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Section } from '@/components/section'
import { Github, Linkedin } from 'lucide-react'
import { readContent } from '@/lib/content'

export default function HomePage() {
  const prefersReduced = useReducedMotion()
  const { about } = readContent()
  const variants = prefersReduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }

  return (
    <Section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.25),transparent_60%)]" />
      <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.1 }}>
        <motion.h1 variants={variants} className="text-4xl sm:text-6xl font-semibold tracking-tight">
          Hi, I&apos;m <span className="bg-gradient-to-r from-accent to-white bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]">Krishna Mahajan</span>
        </motion.h1>
        <motion.p variants={variants} className="mt-3 text-lg text-muted max-w-2xl">
          Software • Data • Product — building ML-infused, full‑stack experiences that ship.
        </motion.p>
        <motion.div variants={variants} className="mt-6 flex flex-wrap gap-3">
          <Link href="/projects"><Button>View Projects</Button></Link>
          <Link href="/contact"><Button variant="secondary">Contact</Button></Link>
          <Link href="/resume"><Button variant="outline">Download Resume</Button></Link>
        </motion.div>
        <motion.div variants={variants} className="mt-6 flex items-center gap-4" aria-label="Social links">
          <a href={about.social.linkedin || '#'} target="_blank" rel="noopener" aria-label="LinkedIn" className="hover:text-accent transition-colors">
            <Linkedin />
          </a>
          <a href={about.social.github || '#'} target="_blank" rel="noopener" aria-label="GitHub" className="hover:text-accent transition-colors">
            <Github />
          </a>
        </motion.div>
      </motion.div>
    </Section>
  )
}

