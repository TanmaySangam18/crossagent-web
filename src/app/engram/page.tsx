import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

export const metadata = { title: 'Engram — CrossAgent' }

export default function EngramPage() {
  return (
    <MarketingLayout>

      <section style={{ padding: '100px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div className="eyebrow">CrossAgent — Engram</div>
          <h1 className="h1">Your agent&apos;s memory.<br />And its security layer.</h1>
          <p className="lead" style={{ marginBottom: 40 }}>
            Persistent behavioral memory, real-time drift detection, and forensic audit trails. Not a database — a behavioral fingerprint.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/install" className="btn btn-primary">Install Engram</Link>
            <Link href="/docs" className="btn btn-ghost">Read the docs</Link>
          </div>
        </div>
      </section>

      <section className="sect">
        <div className="w">
          <div className="eyebrow">Capabilities</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'var(--border)' }}>
            {[
              {
                name: 'Pattern Intelligence',
                desc: 'Clusters behavior across hundreds of sessions using Gemini embeddings. Detects velocity shifts, dominant patterns, and cognitive fingerprinting anomalies before they become incidents.',
              },
              {
                name: 'Forensic Audit',
                desc: '7-event sliding window over a 90-day baseline. Detects drift onset, attack signatures, and exposure windows. Logs every store, search, and relay with risk scoring 0–100.',
              },
              {
                name: 'Manyshot Detection',
                desc: 'Tracks query accumulation across sessions. Identifies coordinated manipulation attempts — the kind that happen across dozens of conversations, not one.',
              },
              {
                name: 'Collective Intelligence',
                desc: 'Anonymized pattern library shared across all Engram users. When one agent sees an attack signature, every agent gets smarter.',
              },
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
          <div className="eyebrow">Quickstart</div>
          <div className="code-block">{`npm install @tanmaysangam018/crossagent

import { Crossagent } from '@tanmaysangam018/crossagent'
const ca = new Crossagent({ apiKey: 'eng_...' })

// scan before passing content to your agent
const scan = await ca.memory.scan(pageContent)
if (scan.verdict === 'definite_injection') return

// store behavioral memory
await ca.memory.add({ userId, message, response })`}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'var(--border)', marginTop: 1 }}>
            {[['v0.4.2', 'SDK Version'], ['8', 'Detection Vectors'], ['<10ms', 'Scan Latency']].map(([n, l]) => (
              <div key={l} style={{ background: 'var(--surface)', padding: '28px' }}>
                <div className="stat-num" style={{ fontSize: 40 }}>{n}</div>
                <div className="stat-label">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </MarketingLayout>
  )
}
