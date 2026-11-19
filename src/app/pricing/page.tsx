import Link from 'next/link'

const MONO = '"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, monospace'

export default function Pricing() {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#ffffff', fontFamily: 'system-ui,-apple-system,sans-serif' }}>
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1e1e1e' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: '#fff', fontFamily: MONO, fontSize: 15, fontWeight: 500 }}>
            <span style={{ color: '#22c55e', fontSize: 16 }}>◈</span>
            crossagent.si
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Link href="/install" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Install</Link>
            <Link href="/changelog" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Changelog</Link>
            <Link href="/docs" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Docs</Link>
            <Link href="/dashboard" style={{ background: '#22c55e', color: '#000', padding: '8px 18px', borderRadius: 7, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>Dashboard</Link>
          </div>
        </div>
      </nav>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 57px)', padding: '80px 24px', textAlign: 'center' }}>
        <p style={{ fontFamily: MONO, fontSize: 11, color: '#555', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 24 }}>Pricing</p>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', border: '1px solid #333', borderRadius: 999, marginBottom: 32 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />
          <span style={{ fontFamily: MONO, fontSize: 12, color: '#888' }}>Coming soon</span>
        </div>

        <h1 style={{ fontSize: 'clamp(36px,6vw,64px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 20, maxWidth: 640 }}>
          Pricing is being finalized.
        </h1>
        <p style={{ fontSize: 16, color: '#888', maxWidth: 440, margin: '0 auto 48px', lineHeight: 1.65 }}>
          Crossagent is free while we&apos;re in early access. Paid plans are coming — when they ship, early users will get a discount.
        </p>

        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/dashboard" style={{ background: '#22c55e', color: '#000', padding: '12px 24px', borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>
            Use it free →
          </Link>
          <a href="mailto:sangam.d@northeastern.edu?subject=Crossagent Pricing" style={{ border: '1px solid #333', color: '#888', padding: '12px 24px', borderRadius: 8, fontSize: 14, textDecoration: 'none' }}>
            Contact us
          </a>
        </div>
      </div>
    </div>
  )
}
