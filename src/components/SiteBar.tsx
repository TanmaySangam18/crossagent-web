'use client'
import Link from 'next/link'

export default function SiteBar() {
  return (
    <header className="bar">
      <Link href="/home" style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink)', textDecoration: 'none', letterSpacing: '-.01em' }}>
        ◈ crossagent
      </Link>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
        <Link href="/pricing" style={{ fontSize: 14, color: 'var(--ink-45)', textDecoration: 'none' }}>Pricing</Link>
        <Link href="/demo" style={{ fontSize: 14, color: 'var(--ink-45)', textDecoration: 'none' }}>Scanner</Link>
        <Link href="/docs" style={{ fontSize: 14, color: 'var(--ink-45)', textDecoration: 'none' }}>Docs</Link>
        <Link href="/dashboard" className="btn btn-primary btn-sm">Get API Key</Link>
      </div>
    </header>
  )
}
