"use client"
import { useEffect } from 'react'
import NProgress from 'nprogress'
import { usePathname } from 'next/navigation'

export function NProgressProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    NProgress.configure({ showSpinner: false })
    NProgress.start()
    NProgress.done()
  }, [pathname])

  return <>{children}</>
}

