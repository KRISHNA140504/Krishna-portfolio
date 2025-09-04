import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container py-20 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-2 text-muted">Page not found.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="underline">Go Home</Link>
        <Link href="/projects" className="underline">Projects</Link>
      </div>
    </div>
  )
}

