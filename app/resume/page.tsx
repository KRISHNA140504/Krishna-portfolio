import { Section } from '@/components/section'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export const metadata = { title: 'Resumes • Krishna Mahajan' }

const roles = [
  { key: 'product', label: 'Product' },
  { key: 'swe', label: 'Software Engineering' },
  { key: 'da', label: 'Data Analyst' },
  { key: 'ds', label: 'Data Scientist' },
  { key: 'marketing', label: 'Marketing' },
  { key: 'sales', label: 'Sales' },
]

export default function ResumePage() {
  return (
    <Section title="Resumes" subtitle="Download role-aligned resumes as PDF.">
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {roles.map((r) => (
          <Button key={r.key} asChild>
            <Link href={`/resumes/${r.key}.pdf`} target="_blank" rel="noopener">{r.label}</Link>
          </Button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">Place your PDFs in <code>/public/resumes</code> with the above filenames.</p>
    </Section>
  )
}

