'use client'
import Link from 'next/link'

const BG = '#0a0a0a'
const TEXT = '#ffffff'
const MUTED = '#888888'
const SUBTLE = '#aaaaaa'
const BORDER = '#1e1e1e'
const ACCENT = '#22c55e'
const MONO = '"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = 'system-ui,-apple-system,sans-serif'
const BACKEND = 'https://backend-wine-phi-85.vercel.app'

const DOWNLOAD_URL = '/crossagent-v2.9.0.zip'

function trackDownload() {
  try {
    fetch(`${BACKEND}/track/download`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userAgent: navigator.userAgent }),
    }).catch(() => {})
  } catch {}
}

const steps = [
  {
    n: '1',
    title: 'Download the extension',
    body: 'Click the button above. A zip file will download to your computer.',
  },
  {
    n: '2',
    title: 'Unzip it',
    body: 'Double-click the downloaded file to unzip it. You\'ll get a folder called crossagent-extension.',
  },
  {
    n: '3',
    title: 'Open Chrome Extensions',
    body: 'In Chrome, go to the address bar and type:',
    code: 'chrome://extensions',
  },
  {
    n: '4',
    title: 'Enable Developer Mode',
    body: 'Toggle "Developer mode" on — it\'s in the top-right corner of the Extensions page.',
  },
  {
    n: '5',
    title: 'Load the extension',
    body: 'Click "Load unpacked" and select the unzipped folder. Crossagent is now installed.',
  },
]

export default function Install() {
  return (
    <div style={{ minHeight: '100vh', background: BG, fontFamily: SANS, color: TEXT }}>
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1e1e1e' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: '#fff', fontFamily: MONO, fontSize: 15, fontWeight: 600 }}>
            <span style={{ color: '#22c55e', fontSize: 16 }}>◈</span>
            crossagent.si
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Link href="/install" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Install</Link>
            <Link href="/changelog" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Changelog</Link>
            <Link href="/pricing" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Pricing</Link>
            <Link href="/docs" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Docs</Link>
            <Link href="/dashboard" style={{ background: '#22c55e', color: '#000', padding: '8px 18px', borderRadius: 7, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>Dashboard</Link>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '80px 32px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', border: `1px solid ${BORDER}`, borderRadius: 999, fontSize: 12, fontFamily: MONO, color: SUBTLE, marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
            v2.9.0 — latest
          </div>
          <h1 style={{ fontSize: 48, fontWeight: 700, letterSpacing: '-0.03em', margin: '0 0 16px', lineHeight: 1.05 }}>
            Install Crossagent
          </h1>
          <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.65, margin: '0 0 36px', maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
            A memory and pattern intelligence layer for your AI tools. Engram learns how you think, finds your cognitive patterns, and gives every AI you use a shared context — with a full enterprise security audit log.
          </p>
          <a href={DOWNLOAD_URL} download
            onClick={trackDownload}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: '#22c55e', color: '#000', padding: '15px 28px',
              borderRadius: 10, fontSize: 16, fontWeight: 600,
              textDecoration: 'none', letterSpacing: '-0.01em',
            }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1v9M4 7l4 4 4-4M2 14h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Download v2.9.0 — free
          </a>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 12, fontFamily: MONO }}>
            32 KB &nbsp;·&nbsp; Chrome + Microsoft Edge &nbsp;·&nbsp; API key from dashboard
          </div>
          <div style={{ marginTop: 12 }}>
            <a href="/crossagent-edge-v2.7.0.zip" download style={{ fontSize: 13, color: SUBTLE, textDecoration: 'underline', textDecorationColor: BORDER }}>
              Download Edge version →
            </a>
          </div>
        </div>

        {/* Steps */}
        <div style={{ border: `1px solid ${BORDER}`, borderRadius: 14, overflow: 'hidden', marginBottom: 40 }}>
          <div style={{ padding: '18px 28px', background: '#111', borderBottom: `1px solid ${BORDER}` }}>
            <span style={{ fontSize: 12, fontFamily: MONO, color: MUTED, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Installation — 5 steps, under 60 seconds</span>
          </div>
          {steps.map((s, i) => (
            <div key={s.n} style={{
              display: 'grid', gridTemplateColumns: '48px 1fr',
              padding: '24px 28px',
              borderBottom: i < steps.length - 1 ? `1px solid ${BORDER}` : 'none',
              background: BG,
            }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#22c55e', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, flexShrink: 0, marginTop: 2 }}>
                {s.n}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: TEXT, marginBottom: 6 }}>{s.title}</div>
                <div style={{ fontSize: 14, color: MUTED, lineHeight: 1.65 }}>{s.body}</div>
                {s.code && (
                  <div style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 10, padding: '8px 14px', background: '#0d0d0d', borderRadius: 7, border: '1px solid #1e1e1e' }}>
                    <span style={{ fontFamily: MONO, fontSize: 13, color: '#4ade80' }}>{s.code}</span>
                    <button
                      onClick={() => navigator.clipboard.writeText(s.code!)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: MUTED, fontSize: 11, fontFamily: MONO, padding: 0 }}
                    >
                      copy
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* After install */}
        <div style={{ padding: '28px 32px', background: '#0a0a0a', borderRadius: 14, marginBottom: 32 }}>
          <div style={{ fontSize: 14, fontFamily: MONO, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>After install</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { tag: '01', text: 'Open ChatGPT, Claude, or any supported AI in Chrome.' },
              { tag: '02', text: 'Engram runs silently in the background — building your memory graph and detecting patterns across every session.' },
              { tag: '03', text: 'Every AI you use now shares the same context. No re-explaining yourself. No lost context between platforms.' },
            ].map(item => (
              <div key={item.tag} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <span style={{ fontFamily: MONO, fontSize: 11, color: 'rgba(255,255,255,0.3)', flexShrink: 0, paddingTop: 2 }}>{item.tag}</span>
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.65 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Supported platforms */}
        <div style={{ padding: '24px 28px', border: `1px solid ${BORDER}`, borderRadius: 12 }}>
          <div style={{ fontSize: 11, fontFamily: MONO, color: MUTED, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>Supported platforms</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[
              { name: 'ChatGPT', color: '#10a37f' },
              { name: 'Claude', color: '#da7756' },
              { name: 'Gemini', color: '#4285f4' },
              { name: 'Perplexity', color: '#20808d' },
              { name: 'Grok', color: '#1d9bf0' },
              { name: 'Mistral', color: '#ff7000' },
              { name: 'Copilot', color: '#0078d4' },
            { name: 'Bing Chat', color: '#0078d4' },
            { name: 'M365 Copilot', color: '#0067b8' },
            ].map(p => (
              <span key={p.name} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', border: `1px solid ${BORDER}`, borderRadius: 999, fontSize: 13, color: SUBTLE }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
                {p.name}
              </span>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 40, fontSize: 13, color: MUTED }}>
          Questions? Reach out on{' '}
          <a href="https://x.com/SangamTanmay" target="_blank" rel="noreferrer" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>X @crossagentsi</a>
        </div>
      </div>
    </div>
  )
}
