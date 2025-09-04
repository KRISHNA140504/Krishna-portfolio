import { Section } from '@/components/section'
import { TimelineItem } from '@/components/timeline-item'
import { readContent } from '@/lib/content'

export const metadata = { title: 'Experience • Krishna Mahajan' }

export default function ExperiencePage() {
  const { experience } = readContent()
  return (
    <Section title="Experience">
      <div className="space-y-6">
        {experience.items.map((e) => (
          <TimelineItem key={`${e.company}-${e.role}`} {...e} />
        ))}
      </div>
    </Section>
  )
}

