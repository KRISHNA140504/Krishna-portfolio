"use client"
import { Section } from '@/components/section'
import { ProjectCard } from '@/components/project-card'
import { readContent } from '@/lib/content'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'

export const metadata = { title: 'Projects • Krishna Mahajan' }

export default function ProjectsPage() {
  const { projects } = readContent()
  const categories = useMemo(() => ['All', ...Array.from(new Set(projects.items.map(i => i.category)))], [projects])
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? projects.items : projects.items.filter(p => p.category === filter)
  return (
    <Section title="Projects" subtitle="Filterable showcase across AI/ML, Web, Data, Security, SalesOps">
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
        {categories.map((c) => (
          <Button key={c} variant={filter === c ? 'default' : 'secondary'} onClick={() => setFilter(c)} aria-selected={filter === c} role="tab">{c}</Button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </Section>
  )
}
