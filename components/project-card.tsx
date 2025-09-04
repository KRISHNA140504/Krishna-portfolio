import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'

export function ProjectCard({ title, category, stack, description, links }: {
  title: string
  category: string
  stack: string[]
  description: string[]
  links?: { github?: string; demo?: string }
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <Badge>{category}</Badge>
      </CardHeader>
      <CardContent>
        <div className="mb-2 flex flex-wrap gap-2">
          {stack.map((s) => (<Badge key={s} variant="secondary">{s}</Badge>))}
        </div>
        <ul className="list-disc pl-5 space-y-1">
          {description.map((d, i) => (<li key={i}>{d}</li>))}
        </ul>
        <div className="mt-3 flex gap-3 text-sm">
          {links?.github && <a className="underline" href={links.github} target="_blank" rel="noopener">GitHub</a>}
          {links?.demo && <a className="underline" href={links.demo} target="_blank" rel="noopener">Demo</a>}
        </div>
      </CardContent>
    </Card>
  )
}

