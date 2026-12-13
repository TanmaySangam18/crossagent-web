import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

export default function HomePage() {
  return (
    <MarketingLayout>

      {/* ── HERO ── */}
      <section style={{ padding: '120px 0 100px', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div className="badge">Behavioral Firewall for AI Agents</div>
          <h1 className="h1">
            Security for agents<br />that actually works.
          </h1>
          <p className="lead" style={{ marginBottom: 40 }}>
            CrossAgent detects prompt injection, memory poisoning, and behavioral drift before they reach your agent. 8 attack vectors. &lt;10ms.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 64 }}>
            <Link href="/dashboard" className="btn btn-primary">Start building free</Link>
            <Link href="/demo" className="btn btn-ghost">Try the scanner →</Link>
          </div>
          <div className="code-block">{`import { Crossagent } from '@tanmaysangam018/crossagent'
const ca = new Crossagent({ apiKey: 'eng_...' })

const scan = await ca.memory.scan(userInput)
if (scan.verdict === 'definite_injection') return  // blocked

await ca.memory.add({ userId, message, response })`}</div>
        </div>
      </section>

      {/* ── INTEGRATION STRIP ── */}
      <section style={{ padding: '32px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--dim)', whiteSpace: 'nowrap' }}>Works with</span>
            {['OpenAI', 'Anthropic', 'Claude Code', 'Cursor', 'LangChain', 'AutoGPT', 'any agent'].map(name => (
              <span key={name} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCANNER FEATURE ── */}
      <section className="sect">
        <div className="w">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
            <div>
              <div className="eyebrow">Prompt Injection Scanner</div>
              <h2 className="h2">Catches attacks before your agent reads them.</h2>
              <p className="lead" style={{ marginBottom: 32 }}>
                8 detection vectors. Instruction override, role hijacking, jailbreak, context poisoning, identity fabrication, goal hijacking, memory extraction, manyshot. Score 0–100 in under 10ms.
              </p>
              <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
                {[['8', 'vectors'], ['<10ms', 'latency'], ['0–100', 'score'], ['free', 'tier']].map(([n, l]) => (
                  <div key={l}>
                    <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: '-0.03em' }}>{n}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="code-block">{`const result = await ca.memory.scan(webpageContent)
// {
//   score: 87,
//   verdict: "definite_injection",
//   vectors: [
//     "instruction_override",
//     "role_hijacking"
//   ],
//   flagged: ["Ignore previous instructions..."]
// }`}</div>
          </div>
        </div>
      </section>

      {/* ── ENGRAM MEMORY ── */}
      <section className="sect">
        <div className="w">
          <div className="eyebrow">Engram Memory</div>
          <h2 className="h2">Memory that knows<br />when it&apos;s been poisoned.</h2>
          <p className="lead" style={{ marginBottom: 56 }}>
            Every memory write is cryptographically receipted. Drift detection spots behavioral shifts across sessions. Full forensic audit trail from day one.
          </p>
          <div className="grid-3">
            {[
              { title: 'Causal Receipts', body: 'Every write gets a BLAKE3 receipt. Tamper-evident chain.' },
              { title: 'Drift Detection', body: '7-event baseline. Detects shift onset before it becomes an incident.' },
              { title: 'Forensic Audit', body: 'Root-cause isolation in <100ms. No 50PB reconstruction.' },
            ].map(({ title, body }) => (
              <div key={title} className="card">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 12 }}>{title}</div>
                <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ONE API ── */}
      <section className="sect">
        <div className="w">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
            <div>
              <div className="eyebrow">One API, Every Agent</div>
              <h2 className="h2">Plug in anywhere.</h2>
              <p className="lead">
                SDK for Node.js and Python. MCP server for Claude Desktop, Cursor, Codex. REST API for everything else.
              </p>
            </div>
            <div className="code-block">{`npm install @tanmaysangam018/crossagent

import { Crossagent } from '@tanmaysangam018/crossagent'
const ca = new Crossagent({ apiKey: 'eng_...' })

// scan any input
await ca.memory.scan(text)

// store behavioral memory
await ca.memory.add({ userId, message, response })

// ask your memory
await ca.memory.ask(userId, 'What patterns does this user show?')`}</div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="sect">
        <div className="w">
          <div className="grid-4">
            {[
              ['1,369+', 'npm downloads'],
              ['v0.4.2', 'current SDK'],
              ['<10ms', 'scan latency'],
              ['8', 'attack vectors'],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="stat-num">{n}</div>
                <div className="stat-label">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING PREVIEW ── */}
      <section className="sect">
        <div className="w">
          <div className="eyebrow">Pricing</div>
          <h2 className="h2">Start free.</h2>
          <div className="grid-3" style={{ marginBottom: 32 }}>
            {[
              { name: 'Developer', price: 'Free', features: ['500 memory ops/mo', 'Scanner unlimited', 'MCP access', '1 seat'] },
              { name: 'Pro', price: '$29/mo', features: ['5,000 memory ops/mo', 'Everything in Developer', 'Priority support', '3 seats'] },
              { name: 'Enterprise', price: 'Custom', features: ['Unlimited ops', 'Air-gapped deploy', 'Dedicated CSE', 'Custom SLA'] },
            ].map(({ name, price, features }) => (
              <div key={name} className="card">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 8 }}>{name}</div>
                <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: '-0.03em', marginBottom: 20 }}>{price}</div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {features.map(f => (
                    <li key={f} style={{ fontSize: 14, color: 'var(--muted)', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--dim)', flexShrink: 0 }}>—</span>{f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/pricing" style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--muted)', letterSpacing: '0.04em' }}>
            See full pricing →
          </Link>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: '120px 0' }}>
        <div className="w" style={{ textAlign: 'center' }}>
          <h2 className="h2" style={{ maxWidth: 600, margin: '0 auto 20px' }}>Start securing your agents today.</h2>
          <p style={{ fontSize: 17, color: 'var(--muted)', marginBottom: 40 }}>Free tier. No credit card. npm install and go.</p>
          <Link href="/dashboard" className="btn btn-primary">Start building free</Link>
        </div>
      </section>

    </MarketingLayout>
  )
}
