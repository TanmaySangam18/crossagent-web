'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const PAGES = [
  ['Home', '/home'],
  ['Pricing', '/pricing'],
  ['Docs', '/docs'],
  ['Scanner', '/demo'],
  ['Platform', '/platform'],
  ['Engram', '/engram'],
  ['Vault', '/vault'],
  ['Federal', '/federal'],
  ['Changelog', '/changelog'],
  ['Blog', '/blog'],
]

const ACCOUNT = [
  ['Log in', '/sign-in'],
  ['Get API Key', '/dashboard'],
]

export default function SiteRail() {
  const path = usePathname()
  const active = (href: string) =>
    path === href || (href !== '/home' && path.startsWith(href))
      ? 'page' as const
      : undefined

  return (
    <aside className="rail">
      <Link href="/home" className="rail-brand">◈ crossagent</Link>
      <nav className="rail-nav" aria-label="Pages">
        {PAGES.map(([label, href]) => (
          <Link key={href} href={href} aria-current={active(href)}>{label}</Link>
        ))}
      </nav>
      <nav className="rail-nav" aria-label="Account">
        {ACCOUNT.map(([label, href]) => (
          <Link key={href} href={href} aria-current={active(href)}>{label}</Link>
        ))}
      </nav>
      <div className="rail-foot">
        <a href="https://crossagentsi.vercel.app" className="rail-status" target="_blank" rel="noopener">
          <span className="rail-dot" />All systems operational
        </a>
      </div>
    </aside>
  )
}
