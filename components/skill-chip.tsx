import { Badge } from './ui/badge'

export function SkillChip({ label }: { label: string }) {
  return <Badge variant="secondary">{label}</Badge>
}

