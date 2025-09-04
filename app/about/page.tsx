import Image from 'next/image'
import { Section } from '@/components/section'
import { readContent } from '@/lib/content'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export const metadata = { title: 'About • Krishna Mahajan' }

export default function AboutPage() {
  const { about, education, skills } = readContent()
  return (
    <Section title="About">
      <div className="grid gap-8 md:grid-cols-[1fr,280px] items-start">
        <div>
          <p className="text-lg text-muted whitespace-pre-line">{about.bio}</p>
          <div className="mt-6">
            <h2 className="text-xl font-semibold">Education</h2>
            <p className="mt-2 text-muted">{education.institution} — {education.degree} ({education.years}) • CGPA {education.cgpa}</p>
          </div>
          <div className="mt-6 space-y-4">
            <h2 className="text-xl font-semibold">Skills</h2>
            {Object.entries(skills.groups).map(([group, items]) => (
              <div key={group}>
                <h3 className="text-sm uppercase tracking-wide text-muted">{group}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {items.map((s) => (<Badge key={s} variant="secondary">{s}</Badge>))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="justify-self-center md:justify-self-end">
          <div className="relative h-56 w-56 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-muted/10 to-transparent">
            <Image src={about.headshot} alt="Krishna Mahajan" fill sizes="224px" className="object-cover" />
          </div>
          <div className="mt-4 grid gap-2">
            <Button asChild><a href="/resume">Download Resume</a></Button>
          </div>
        </div>
      </div>
    </Section>
  )
}

