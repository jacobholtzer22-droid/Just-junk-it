'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react'

/**
 * The phone menu's <details>. The header sits in the root layout and survives
 * client-side navigation, so nothing would close it: close on every route change,
 * and on a link tap (a link to the current page changes no route).
 */
export default function PhoneMenu({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null)
  const pathname = usePathname()
  const lastPath = useRef(pathname)

  const close = () => {
    const menu = ref.current
    if (!menu?.open) return
    // A keyboard user on a menu link lands back on the Menu button, not nowhere.
    if (menu.contains(document.activeElement)) menu.querySelector('summary')?.focus({ preventScroll: true })
    menu.open = false
  }

  // Not on first load, so a menu opened before the script arrives stays open.
  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    close()
  }, [pathname])

  const onClick = (e: MouseEvent) => {
    if ((e.target as Element).closest('a')) close()
  }

  return (
    <details ref={ref} className={className} onClick={onClick}>
      {children}
    </details>
  )
}
