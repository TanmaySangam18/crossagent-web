import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <Link href="/home" style={{ fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500, color: 'var(--text)', letterSpacing: '-0.02em' }}>
          ◈ crossagent
        </Link>
        <nav className="footer-links">
          {([
            ['Scanner', '/demo'],
            ['Docs', '/docs'],
            ['Pricing', '/pricing'],
            ['Trust', '/trust'],
            ['Privacy', '/privacy'],
            ['Terms', '/terms'],
          ] as [string, string][]).map(([label, href]) => (
            <Link key={label} href={href} className="footer-link">{label}</Link>
          ))}
        </nav>
      </div>
      <div style={{ borderTop: '1px solid var(--border)' }}>
        <div className="footer-strip">
          <span>© 2026 CrossAgent · crossagentsi.vercel.app</span>
          <span>sangam.d@northeastern.edu</span>
        </div>
      </div>
    </footer>
  )
}
