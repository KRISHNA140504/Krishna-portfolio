"use client"
import { Section } from '@/components/section'
import { Button } from '@/components/ui/button'
import { readContent } from '@/lib/content'
import { useState } from 'react'

export const metadata = { title: 'Contact • Krishna Mahajan' }

export default function ContactPage() {
  const { contact } = readContent()
  const [sent, setSent] = useState(false)
  const action = process.env.NEXT_PUBLIC_FORMSPREE_ID
    ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`
    : undefined

  return (
    <Section title="Contact" subtitle="Let’s build something together.">
      <div className="grid gap-8 md:grid-cols-2">
        <form
          method="POST"
          action={action}
          onSubmit={(e) => {
            if (!action) e.preventDefault()
            setSent(true)
          }}
          className="grid gap-3"
          aria-label="Contact form"
        >
          <input type="text" name="name" placeholder="Name" className="rounded-md bg-white/5 px-3 py-2" required />
          <input type="email" name="email" placeholder="Email" className="rounded-md bg-white/5 px-3 py-2" required />
          <input type="text" name="_gotcha" className="hidden" aria-hidden="true" tabIndex={-1} />
          <textarea name="message" placeholder="Message" className="rounded-md bg-white/5 px-3 py-2 min-h-[140px]" required />
          <Button type="submit">Send</Button>
          {sent && <p role="status" className="text-sm text-muted">Thanks! I’ll get back to you shortly.</p>}
          {!action && (
            <p className="text-xs text-muted">No form backend configured. Email me instead.</p>
          )}
        </form>
        <div className="space-y-3">
          <Button asChild variant="outline"><a href={`mailto:${contact.emails[0]}`}>Email: {contact.emails[0]}</a></Button>
          <Button asChild variant="outline"><a href={`tel:${contact.phone}`}>Phone: {contact.phone}</a></Button>
          <div className="text-sm text-muted">Also on LinkedIn and GitHub via header/footer.</div>
        </div>
      </div>
    </Section>
  )
}

