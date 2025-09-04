import { Badge } from './ui/badge'

export function TimelineItem({ company, role, period, bullets }: { company: string; role: string; period: string; bullets: string[] }) {
  return (
    <article className="relative pl-6">
      <div className="absolute left-0 top-1 h-3 w-3 rounded-full bg-accent" />
      <header className="flex flex-wrap items-center gap-2">
        <h3 className="text-xl font-semibold">{role}</h3>
        <Badge variant="secondary">{company}</Badge>
        <span className="text-sm text-muted">{period}</span>
      </header>
      <ul className="mt-2 list-disc pl-5 space-y-1 text-muted">
        {bullets.map((b, i) => (<li key={i}>{b}</li>))}
      </ul>
    </article>
  )
}

