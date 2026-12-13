import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

export const metadata = { title: 'Platform — CrossAgent' }

const MODULES = [
  {
    id: '01',
    name: 'Engram',
    category: 'Memory Layer',
    desc: 'Persistent, namespaced semantic memory for AI agents. Store structured facts, retrieve by similarity, isolate by org and user. Backed by pgvector with 768-dimension Gemini embeddings.',
    specs: ['pgvector · Supabase', 'gemini-embedding-001', '768-dim vectors', 'Sub-50ms retrieval', 'Namespace isolation'],
    href: '/engram',
  },
  {
    id: '02',
    name: 'Vault',
    category: 'Credential Isolation',
    desc: 'Cryptographic secret management for agent runtimes. Credentials are never exposed in context — Vault intercepts requests, injects at execution time, and logs every access event.',
    specs: ['Runtime injection', 'Zero context exposure', 'Tamper-evident log', 'Per-agent scoping', 'Revocation support'],
    href: '/vault',
  },
  {
    id: '03',
    name: 'Scanner',
    category: 'Threat Detection',
    desc: 'Real-time analysis of every agent input. Detects prompt injection, context poisoning, goal hijacking, and data exfiltration patterns. Outputs structured threat reports to SIEM.',
    specs: ['Injection detection', 'Context poisoning', 'Goal drift analysis', 'SIEM-compatible output', 'Live scoring'],
    href: '/demo',
  },
  {
    id: '04',
    name: 'Federal',
    category: 'Air-Gapped Deployment',
    desc: 'Full platform for classified environments. Air-gapped, IL4/IL5-configurable, FedRAMP-aligned architecture.',
    specs: ['Air-gapped deployment', 'IL4 / IL5 config', 'FedRAMP-aligned', 'Dedicated CSE', 'On-premise VPC'],
    href: '/federal',
  },
]

export default function PlatformPage() {
  return (
    <MarketingLayout>

      <section style={{ padding: '100px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div className="eyebrow">Platform</div>
          <h1 className="h1">Every layer<br />an agent needs.</h1>
          <p className="lead">Memory. Vault. Scanner. Federal. One platform, one API, every agent.</p>
        </div>
      </section>

      <section className="sect">
        <div className="w">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'var(--border)' }}>
            {MODULES.map(({ id, name, category, desc, specs, href }) => (
              <div key={id} style={{ background: 'var(--bg)', padding: '48px 40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--dim)', letterSpacing: '0.08em', marginBottom: 8 }}>{id} · {category}</div>
                  <h2 style={{ fontSize: 32, fontWeight: 500, letterSpacing: '-0.03em', marginBottom: 16 }}>{name}</h2>
                  <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.75, marginBottom: 24 }}>{desc}</p>
                  <Link href={href} style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--muted)' }}>Learn more →</Link>
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 32 }}>
                  {specs.map(s => (
                    <li key={s} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)', display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ color: 'var(--border)' }}>—</span>{s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

    </MarketingLayout>
  )
}
