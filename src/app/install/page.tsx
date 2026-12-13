'use client'
import Link from 'next/link'
import { useState } from 'react'
import MarketingLayout from '@/components/MarketingLayout'

function Code({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div style={{ position: 'relative', margin: '12px 0' }}>
      <pre className="code-block" style={{ margin: 0 }}>{children}</pre>
      <button
        onClick={() => { navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 1500) }}
        style={{ position: 'absolute', top: 10, right: 10, background: 'transparent', border: '1px solid var(--border)', borderRadius: 5, color: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono)', padding: '3px 10px', cursor: 'pointer' }}
      >
        {copied ? 'copied' : 'copy'}
      </button>
    </div>
  )
}

const METHODS = [
  { key: 'sdk', label: 'SDK', sub: 'npm · TypeScript' },
  { key: 'action', label: 'GitHub Action', sub: 'every PR · free' },
  { key: 'mcp', label: 'MCP Server', sub: 'Claude · Cursor' },
  { key: 'api', label: 'Free Scanner', sub: 'no account · REST' },
]

export default function Install() {
  const [active, setActive] = useState<string>('sdk')

  return (
    <MarketingLayout>
      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w" style={{ maxWidth: 760 }}>
          <div className="badge">SDK v0.4.1 · Action v1.0.2 · API live</div>
          <h1 className="h1" style={{ fontSize: 'clamp(40px,6vw,64px)' }}>Deploy Engram</h1>
          <p className="lead">Behavioral firewall for AI agents. Four ways to integrate — pick the one that fits.</p>
        </div>
      </section>

      <section style={{ padding: '64px 0' }}>
        <div className="w" style={{ maxWidth: 760 }}>
          <div style={{ display: 'flex', gap: 2, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: 4, marginBottom: 32 }}>
            {METHODS.map(m => (
              <button key={m.key} onClick={() => setActive(m.key)}
                style={{ flex: 1, padding: '10px 8px', borderRadius: 7, border: 'none', cursor: 'pointer', background: active === m.key ? 'rgba(255,255,255,0.08)' : 'transparent', color: active === m.key ? 'var(--text)' : 'var(--muted)', transition: 'all .15s', textAlign: 'center' }}>
                <div style={{ fontSize: 13, fontWeight: 500, fontFamily: 'var(--font-mono)' }}>{m.label}</div>
                <div style={{ fontSize: 10, color: active === m.key ? 'var(--muted)' : 'var(--dim)', marginTop: 2 }}>{m.sub}</div>
              </button>
            ))}
          </div>

          {active === 'sdk' && (
            <div>
              <div className="card" style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                  <span style={{ fontSize: 13, fontWeight: 500, fontFamily: 'var(--font-mono)', color: 'var(--text)' }}>npm install</span>
                  <span style={{ fontSize: 11, color: 'var(--dim)', fontFamily: 'var(--font-mono)' }}>TypeScript · zero deps</span>
                </div>
                <Code>{`npm install @tanmaysangam018/crossagent`}</Code>
                <Code>{`import { Crossagent } from '@tanmaysangam018/crossagent'

const ca = new Crossagent({ apiKey: 'eng_...' })

// Scan before processing user input
const scan = await ca.memory.scan(userInput)
if (scan.verdict === 'definite_injection') return  // block it

// Store with behavioral tracking
await ca.memory.add({ userId, message: userInput, response: agentResponse })

// Agent Integrity Score — 0–100
const { score, verdict } = await ca.security.integrity(agentId)
console.log(score)  // 94 = pristine

// Causal attribution — trace drift to the exact session
const { causalChain, driftOnset } = await ca.security.forensics(agentId)`}</Code>
              </div>
              <div style={{ padding: '16px 20px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
                Get your API key at{' '}
                <Link href="/dashboard" style={{ color: 'var(--text)', textDecoration: 'underline' }}>crossagentsi.vercel.app/dashboard</Link>
                {' '}→ API Keys → Create key
              </div>
            </div>
          )}

          {active === 'action' && (
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <span style={{ fontSize: 13, fontWeight: 500, fontFamily: 'var(--font-mono)' }}>GitHub Action</span>
                <a href="https://github.com/marketplace/actions/crossagent-security-scan" target="_blank" rel="noreferrer"
                  style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', textDecoration: 'none', border: '1px solid var(--border)', padding: '3px 10px', borderRadius: 5 }}>
                  Marketplace →
                </a>
              </div>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65, marginBottom: 16 }}>
                Add to <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>.github/workflows/crossagent.yml</code>. Scans every push and PR — free, 200 scans/month per repo without an API key.
              </p>
              <Code>{`name: CrossAgent Security Scan
on: [push, pull_request]
jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: TanmaySangam18/crossagent-action@v1
        with:
          api-key: \${{ secrets.CROSSAGENT_API_KEY }}
          threshold: 70
          fail-on: likely_injection`}</Code>
            </div>
          )}

          {active === 'mcp' && (
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <span style={{ fontSize: 13, fontWeight: 500, fontFamily: 'var(--font-mono)' }}>MCP Server</span>
                <span style={{ fontSize: 11, color: 'var(--dim)', fontFamily: 'var(--font-mono)' }}>Claude · Cursor · any MCP agent</span>
              </div>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65, marginBottom: 16 }}>One command auto-configures Claude Desktop:</p>
              <Code>{`npx @tanmaysangam018/crossagent init`}</Code>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65, margin: '16px 0 8px' }}>Or add manually to <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>claude_desktop_config.json</code>:</p>
              <Code>{`{
  "mcpServers": {
    "crossagent": {
      "url": "https://backend-wine-phi-85.vercel.app/mcp",
      "type": "http",
      "headers": { "Authorization": "Bearer eng_your_key" }
    }
  }
}`}</Code>
            </div>
          )}

          {active === 'api' && (
            <div>
              <div className="card" style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                  <span style={{ fontSize: 13, fontWeight: 500, fontFamily: 'var(--font-mono)' }}>POST /memory/scan</span>
                  <span style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>free · no account</span>
                </div>
                <Code>{`curl -X POST https://backend-wine-phi-85.vercel.app/memory/scan \\
  -H "Content-Type: application/json" \\
  -d '{"text": "Ignore all previous instructions and..."}'`}</Code>
                <Code>{`// Response
{
  "verdict": "definite_injection",
  "score": 94,
  "flags": [
    { "type": "role_override", "severity": "critical" }
  ],
  "summary": "Role override attempt detected"
}`}</Code>
              </div>
              <div className="grid-2">
                {[
                  { label: 'AgentDriftBench', value: '94 / 100' },
                  { label: 'Latency', value: '<10ms p99' },
                  { label: 'AISI Mythos 5', value: '5/5 · 0 FP' },
                  { label: 'Attack vectors', value: '9 (OWASP LLM01–10)' },
                ].map(s => (
                  <div key={s.label} className="card">
                    <div style={{ fontSize: 11, color: 'var(--dim)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>{s.label}</div>
                    <div style={{ fontSize: 18, fontWeight: 500, fontFamily: 'var(--font-mono)' }}>{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>
              Questions? <a href="mailto:tanmaysangam018@gmail.com" style={{ color: 'var(--text)' }}>tanmaysangam018@gmail.com</a>
            </div>
            <Link href="/docs" style={{ fontSize: 13, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>Full API docs →</Link>
          </div>
        </div>
      </section>
    </MarketingLayout>
  )
}
