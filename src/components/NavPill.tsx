'use client'
import Link from 'next/link'

export default function NavPill() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/home" className="nav-logo">◈ crossagent</Link>
        <div className="nav-right">
          <Link href="/demo" className="nav-link">Scanner</Link>
          <Link href="/docs" className="nav-link">Docs</Link>
          <Link href="/bench" className="nav-link">Benchmark</Link>
          <Link href="/compare" className="nav-link">Compare</Link>
          <Link href="/pricing" className="nav-link">Pricing</Link>
          <Link href="/dashboard" className="nav-btn">Get API Key</Link>
        </div>
      </div>
    </nav>
  )
}
