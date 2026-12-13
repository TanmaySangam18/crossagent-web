'use client'
import { useEffect, useRef } from 'react'
import MarketingLayout from '@/components/MarketingLayout'
import Link from 'next/link'

export default function VaultPage() {
  const epochRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const id = setInterval(() => {
      if (epochRef.current) epochRef.current.textContent = Date.now().toString()
    }, 1)
    return () => clearInterval(id)
  }, [])

  return (
    <MarketingLayout>

      <section style={{ padding: '100px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div className="eyebrow">CrossAgent — Vault</div>
          <h1 className="h1">The key doesn&apos;t exist<br />long enough to steal.</h1>
          <p style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--dim)', marginBottom: 24, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Key epoch — <span ref={epochRef}>—</span>
          </p>
          <p className="lead" style={{ marginBottom: 40 }}>
            One API. The key changes every millisecond. Not even AI can crack what it cannot predict.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/dashboard" className="btn btn-primary">Get API Key</Link>
            <Link href="/docs" className="btn btn-ghost">Read the docs</Link>
          </div>
        </div>
      </section>

      <section className="sect">
        <div className="w">
          <div style={{ background: 'rgba(239,68,68,0.06)', borderLeft: '2px solid rgba(239,68,68,0.5)', padding: '24px 28px', marginBottom: 64 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(239,68,68,0.6)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
              Dec 2, 2026 — NSA · CISA · White House
            </div>
            <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.75 }}>
              Anthropic and OpenAI told the US government: their AI models found mathematical weaknesses in the encryption protecting the internet.
            </p>
            <p style={{ fontSize: 17, fontWeight: 500, marginTop: 12, letterSpacing: '-0.01em' }}>
              &ldquo;This is no longer a drill.&rdquo; — Matthew Prince, CEO Cloudflare
            </p>
          </div>

          <div className="eyebrow">Why it&apos;s unbreakable</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'var(--border)' }}>
            {[
              { name: 'Millisecond Ratchet', desc: 'HKDF-SHA256 derives a unique key per message from (sharedSecret, counter, epochMs). The key is used once and never stored. Forward secrecy by construction.' },
              { name: 'Post-Quantum Handshake', desc: "Session establishment uses ML-KEM-768 (FIPS 203). Resistant to Shor's algorithm. Safe against harvest-now-decrypt-later attacks even with a 5,000-qubit machine." },
              { name: 'Replay Detection', desc: 'Every envelope carries a counter. Out-of-order or duplicate delivery is rejected at the protocol level before decryption even begins.' },
              { name: 'Injection Scan on Arrival', desc: "Every decrypted message passes through Engram's injection scanner before it reaches your agent. Encrypted delivery + behavioral protection in one call." },
            ].map(({ name, desc }) => (
              <div key={name} style={{ background: 'var(--bg)', padding: '36px 40px', display: 'grid', gridTemplateColumns: '240px 1fr', gap: 48, alignItems: 'start' }}>
                <h3 className="h3" style={{ marginBottom: 0 }}>{name}</h3>
                <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.75 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sect">
        <div className="w">
          <div className="eyebrow">2 endpoints. That&apos;s it.</div>
          <div className="code-block">{`// send — key derived and immediately destroyed
const envelope = await fetch('/vault/send', {
  method: 'POST',
  body: JSON.stringify({ session_id, message: 'payload' })
}).then(r => r.json())

// receive — injection-scanned, replay-protected
const { plaintext } = await fetch('/vault/receive', {
  method: 'POST',
  body: JSON.stringify(envelope)
}).then(r => r.json())`}</div>

          <div className="grid-3" style={{ marginTop: 1 }}>
            {[['ML-KEM-768', 'Handshake'], ['AES-256-GCM', 'Message cipher'], ['<10ms', 'Encrypt + scan']].map(([n, l]) => (
              <div key={l} className="card">
                <div className="stat-num" style={{ fontSize: 28 }}>{n}</div>
                <div className="stat-label">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </MarketingLayout>
  )
}
