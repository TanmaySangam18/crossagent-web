'use client'
import Link from 'next/link'

const MONO = '"SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Helvetica, Arial, sans-serif'

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: SANS,
      color: '#e5e5e5',
      padding: '32px',
      textAlign: 'center',
    }}>
      {/* Logo */}
      <div style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em', color: '#fff', marginBottom: 48 }}>
        crossagent<span style={{ color: '#2563eb' }}>.si</span>
      </div>

      {/* Headline */}
      <h1 style={{ fontSize: 42, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 20px', maxWidth: 520 }}>
        Moving to the Chrome Web Store.
      </h1>
      <p style={{ fontSize: 17, color: '#888', lineHeight: 1.7, maxWidth: 440, margin: '0 0 48px' }}>
        Crossagent is getting a proper home. The extension will be available on the Chrome Web Store soon — no more zip files.
      </p>

      {/* Agent pills */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 56 }}>
        {[
          { label: '@claude',      color: '#da7756' },
          { label: '@chatgpt',     color: '#10a37f' },
          { label: '@gemini',      color: '#4285f4' },
          { label: '@perplexity',  color: '#20808d' },
          { label: '@grok',        color: '#1d9bf0' },
          { label: '@mistral',     color: '#ff7000' },
          { label: '@copilot',     color: '#0078d4' },
        ].map(a => (
          <span key={a.label} style={{
            fontFamily: MONO, fontSize: 12, fontWeight: 700,
            color: a.color, background: a.color + '18',
            border: `1px solid ${a.color}40`,
            padding: '5px 12px', borderRadius: 6,
          }}>{a.label}</span>
        ))}
      </div>

      {/* CTA row */}
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', marginBottom: 64 }}>
        <a
          href="https://x.com/SangamTanmay"
          target="_blank"
          rel="noreferrer"
          style={{
            background: '#fff', color: '#0a0a0a',
            padding: '12px 24px', borderRadius: 8,
            fontSize: 14, fontWeight: 600, textDecoration: 'none',
          }}
        >
          Follow for launch update →
        </a>
        <Link href="/docs" style={{ color: '#888', fontSize: 14, textDecoration: 'none', borderBottom: '1px solid #333', paddingBottom: 1 }}>
          Developer API
        </Link>
      </div>

      {/* Footer links */}
      <div style={{ display: 'flex', gap: 24, fontSize: 13, color: '#555' }}>
        <Link href="/privacy" style={{ color: '#555', textDecoration: 'none' }}>Privacy</Link>
        <Link href="/terms" style={{ color: '#555', textDecoration: 'none' }}>Terms</Link>
        <Link href="/docs" style={{ color: '#555', textDecoration: 'none' }}>API Docs</Link>
        <Link href="/changelog" style={{ color: '#555', textDecoration: 'none' }}>Changelog</Link>
      </div>
    </div>
  )
}
