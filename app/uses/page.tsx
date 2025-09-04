import { Section } from '@/components/section'

export const metadata = { title: 'Uses • Krishna Mahajan' }

export default function UsesPage() {
  return (
    <Section title="Uses" subtitle="Tools and tech I use daily.">
      <ul className="list-disc pl-5 space-y-1 text-muted">
        <li>Editor: VS Code, JetBrains</li>
        <li>Languages: TypeScript, Python, SQL</li>
        <li>Frameworks: Next.js, React, Flask</li>
        <li>Data: Pandas, scikit-learn, Power BI</li>
        <li>Design: Figma; Versioning: GitHub</li>
      </ul>
    </Section>
  )
}

