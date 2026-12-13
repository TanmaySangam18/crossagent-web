'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { label: 'Home',     href: '/home' },
  { label: 'Engram',   href: '/engram' },
  { label: 'Vault',    href: '/vault' },
  { label: 'Demo',     href: '/demo' },
  { label: 'Docs',     href: '/docs' },
  { label: 'GitHub →', href: 'https://github.com/TanmaySangam18', external: true },
]

export default function SideNav() {
  const path = usePathname()

  return (
    <aside style={{
      width: '220px', minWidth: '220px', minHeight: '100vh',
      borderRight: '1px solid #e4e4e0', padding: '32px 24px',
      background: '#f7f7f5',
      display: 'flex', flexDirection: 'column', position: 'sticky',
      top: 0, height: '100vh', overflowY: 'auto',
    }}>
      {/* Logo */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', marginBottom: '40px' }}>
        <span style={{ color: '#0d0d0d', fontSize: '16px' }}>◆</span>
        <span style={{ color: '#0d0d0d', fontFamily: "'Roboto Mono', monospace", fontWeight: 400, fontSize: '13px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>CrossAgent</span>
      </Link>

      {/* Nav links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
        {links.map(({ label, href, external }) => {
          const active = !external && (href === '/' ? path === '/' : path.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              style={{
                fontFamily: "'Roboto Mono', monospace",
                fontSize: '12px',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                color: active ? '#0d0d0d' : '#888',
                textDecoration: 'none',
                padding: '6px 8px',
                borderRadius: '4px',
                background: active ? '#e8e8e4' : 'transparent',
                transition: 'color 0.1s, background 0.1s',
              }}
            >
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '32px' }}>
        <Link href="/sign-in" style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '12px', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#888', textDecoration: 'none', padding: '6px 8px' }}>
          Log in
        </Link>
        <Link href="/dashboard" style={{
          fontFamily: "'Roboto Mono', monospace",
          fontSize: '12px', fontWeight: 400, color: '#fff', background: '#0d0d0d',
          padding: '8px 12px', borderRadius: '20px', textDecoration: 'none',
          textAlign: 'center', letterSpacing: '0.06em', textTransform: 'uppercase',
        }}>
          Get API Key
        </Link>
        <span style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '11px', color: '#16a34a', marginTop: '8px', letterSpacing: '0.08em' }}>● Live</span>
      </div>
    </aside>
  )
}
