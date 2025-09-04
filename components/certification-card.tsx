import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

export function CertificationCard({ title, issuer, year, url, domain }: {
  title: string
  issuer: string
  year?: string
  url?: string
  domain?: string
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted">{issuer} {year ? `• ${year}` : ''}</p>
        {domain && <p className="text-xs mt-1">{domain}</p>}
        {url && (
          <a className="mt-2 inline-block underline" href={url} target="_blank" rel="noopener">View credential</a>
        )}
      </CardContent>
    </Card>
  )
}

