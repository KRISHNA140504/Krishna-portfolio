import { Section } from '@/components/section'
import { CertificationCard } from '@/components/certification-card'
import { readContent } from '@/lib/content'

export const metadata = { title: 'Certifications • Krishna Mahajan' }

export default function CertificationsPage() {
  const { certifications } = readContent()
  return (
    <Section title="Certifications">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.items.map((c) => (
          <CertificationCard key={c.title} {...c} />
        ))}
      </div>
    </Section>
  )
}

