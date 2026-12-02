'use client'
import Link from 'next/link'
import { useState } from 'react'

const BG = '#0a0a0a'
const TEXT = '#ffffff'
const MUTED = '#888888'
const SUBTLE = '#aaaaaa'
const BORDER = '#1e1e1e'
const ACCENT = '#22c55e'
const MONO = '"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = 'system-ui,-apple-system,sans-serif'

function Code({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div style={{ position: 'relative', margin: '12px 0' }}>
      <pre style={{ fontFamily: MONO, fontSize: 13, lineHeight: 1.75, background: '#0d0d0d', border: `1px solid ${BORDER}`, borderRadius: 8, padding: '16px 20px', overflowX: 'auto', color: '#a3e6a3', margin: 0 }}>
        {children}
      </pre>
      <button onClick={() => { navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 1500) }}
        style={{ position: 'absolute', top: 10, right: 10, background: 'transparent', border: `1px solid ${BORDER}`, borderRadius: 5, color: MUTED, fontSize: 11, fontFamily: MONO, padding: '3px 10px', cursor: 'pointer' }}>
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
    <div style={{ minHeight: '100vh', background: BG, fontFamily: SANS, color: TEXT }}>
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: '#fff', fontFamily: MONO, fontSize: 15, fontWeight: 600 }}>
            <span style={{ color: ACCENT, fontSize: 16 }}>◈</span> crossagent.si
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {['/docs', '/pricing', '/demo', '/dashboard'].map(href => (
              <Link key={href} href={href} style={{ color: MUTED, textDecoration: 'none', fontSize: 14 }}>
                {href.slice(1).charAt(0).toUpperCase() + href.slice(2)}
              </Link>
            ))}
            <Link href="/dashboard" style={{ background: ACCENT, color: '#000', padding: '8px 18px', borderRadius: 7, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>Dashboard</Link>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: 760, margin: '0 auto', padding: '80px 32px 120px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', border: `1px solid ${BORDER}`, borderRadius: 999, fontSize: 12, fontFamily: MONO, color: SUBTLE, marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: ACCENT, display: 'inline-block' }} />
            SDK v0.4.1 · Action v1.0.2 · API live
          </div>
          <h1 style={{ fontSize: 48, fontWeight: 700, letterSpacing: '-0.03em', margin: '0 0 16px', lineHeight: 1.05 }}>
            Deploy Engram
          </h1>
          <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.65, margin: '0 auto 0', maxWidth: 500 }}>
            Behavioral firewall for AI agents. Detects prompt injection, context poisoning, and behavioral drift. Four ways to integrate — pick the one that fits.
          </p>
        </div>

        {/* Method tabs */}
        <div style={{ display: 'flex', gap: 2, background: '#111', border: `1px solid ${BORDER}`, borderRadius: 10, padding: 4, marginBottom: 32 }}>
          {METHODS.map(m => (
            <button key={m.key} onClick={() => setActive(m.key)}
              style={{ flex: 1, padding: '10px 8px', borderRadius: 7, border: 'none', cursor: 'pointer', background: active === m.key ? '#1e1e1e' : 'transparent', color: active === m.key ? '#fff' : MUTED, transition: 'all .15s', textAlign: 'center' }}>
              <div style={{ fontSize: 13, fontWeight: 600, fontFamily: MONO }}>{m.label}</div>
              <div style={{ fontSize: 10, color: active === m.key ? SUBTLE : '#444', marginTop: 2 }}>{m.sub}</div>
            </button>
          ))}
        </div>

        {/* SDK */}
        {active === 'sdk' && (
          <div>
            <div style={{ background: '#111', border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
              <div style={{ padding: '14px 20px', borderBottom: `1px solid ${BORDER}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 600, fontFamily: MONO, color: ACCENT }}>npm install</span>
                <span style={{ fontSize: 11, color: MUTED, fontFamily: MONO }}>TypeScript · zero deps</span>
              </div>
              <div style={{ padding: '20px 24px' }}>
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
const { causalChain, driftOnset } = await ca.security.forensics(agentId)

// Cross-session many-shot detector
const { risk, dailyGrowthRate, onset } = await ca.security.manyshot()`}</Code>
              </div>
            </div>
            <div style={{ padding: '16px 20px', background: '#0a1a0a', border: `1px solid #1a3a1a`, borderRadius: 10, fontSize: 13, color: '#4ade80', fontFamily: MONO }}>
              Get your API key at{' '}
              <Link href="/dashboard" style={{ color: ACCENT, textDecoration: 'underline' }}>crossagentsi.vercel.app/dashboard</Link>
              {' '}→ API Keys → Create key
            </div>
          </div>
        )}

        {/* GitHub Action */}
        {active === 'action' && (
          <div>
            <div style={{ background: '#111', border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
              <div style={{ padding: '14px 20px', borderBottom: `1px solid ${BORDER}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 600, fontFamily: MONO, color: ACCENT }}>GitHub Action</span>
                <a href="https://github.com/marketplace/actions/crossagent-security-scan" target="_blank" rel="noreferrer"
                  style={{ fontSize: 11, color: MUTED, fontFamily: MONO, textDecoration: 'none', border: `1px solid ${BORDER}`, padding: '3px 10px', borderRadius: 5 }}>
                  Marketplace →
                </a>
              </div>
              <div style={{ padding: '20px 24px' }}>
                <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.65, marginBottom: 16 }}>
                  Add to <code style={{ fontFamily: MONO, fontSize: 13, color: SUBTLE }}>.github/workflows/crossagent.yml</code>. Scans every push and PR — free, 200 scans/month per repo without an API key.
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
          api-key: \${{ secrets.CROSSAGENT_API_KEY }}  # optional
          threshold: 70        # risk score 0-100, default 70
          fail-on: likely_injection  # or: suspicious | definite_injection`}</Code>
                <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.65, margin: '16px 0 8px' }}>Outputs you can use in later steps:</p>
                <Code>{`\${{ steps.scan.outputs.findings-count }}   # number of issues
\${{ steps.scan.outputs.highest-score }}   # 0-100
\${{ steps.scan.outputs.verdict }}         # clean | suspicious | likely_injection | definite_injection`}</Code>
              </div>
            </div>
            <div style={{ padding: '16px 20px', background: '#0a0a1a', border: `1px solid #1a1a3a`, borderRadius: 10, fontSize: 13, color: SUBTLE, fontFamily: MONO }}>
              Scans: template literals, JSON prompt keys, .env values, YAML, .md files, .py triple-quoted strings · Skips: node_modules, .git, dist, build
            </div>
          </div>
        )}

        {/* MCP */}
        {active === 'mcp' && (
          <div>
            <div style={{ background: '#111', border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
              <div style={{ padding: '14px 20px', borderBottom: `1px solid ${BORDER}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 600, fontFamily: MONO, color: ACCENT }}>MCP Server</span>
                <span style={{ fontSize: 11, color: MUTED, fontFamily: MONO }}>Claude · Cursor · any MCP agent</span>
              </div>
              <div style={{ padding: '20px 24px' }}>
                <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.65, marginBottom: 16 }}>
                  One command auto-configures Claude Desktop:
                </p>
                <Code>{`npx @tanmaysangam018/crossagent init`}</Code>
                <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.65, margin: '16px 0 8px' }}>Or add manually to <code style={{ fontFamily: MONO, fontSize: 13, color: SUBTLE }}>claude_desktop_config.json</code>:</p>
                <Code>{`{
  "mcpServers": {
    "crossagent": {
      "url": "https://backend-wine-phi-85.vercel.app/mcp",
      "type": "http",
      "headers": {
        "Authorization": "Bearer eng_your_key"
      }
    }
  }
}`}</Code>
                <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.65, marginTop: 16 }}>
                  7 tools: <code style={{ fontFamily: MONO, fontSize: 12, color: SUBTLE }}>remember</code> · <code style={{ fontFamily: MONO, fontSize: 12, color: SUBTLE }}>recall</code> · <code style={{ fontFamily: MONO, fontSize: 12, color: SUBTLE }}>get_context</code> · <code style={{ fontFamily: MONO, fontSize: 12, color: SUBTLE }}>get_profile</code> · <code style={{ fontFamily: MONO, fontSize: 12, color: SUBTLE }}>integrity_check</code> · <code style={{ fontFamily: MONO, fontSize: 12, color: SUBTLE }}>forensics</code> · <code style={{ fontFamily: MONO, fontSize: 12, color: SUBTLE }}>pattern_signal</code>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Free Scanner */}
        {active === 'api' && (
          <div>
            <div style={{ background: '#111', border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
              <div style={{ padding: '14px 20px', borderBottom: `1px solid ${BORDER}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 600, fontFamily: MONO, color: ACCENT }}>POST /memory/scan</span>
                <span style={{ fontSize: 11, color: '#4ade80', fontFamily: MONO }}>free · no account · no rate limit</span>
              </div>
              <div style={{ padding: '20px 24px' }}>
                <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.65, marginBottom: 16 }}>
                  Scan any text for injection, context poisoning, and jailbreak attempts. 9 attack vectors, &lt;10ms, no authentication required.
                </p>
                <Code>{`curl -X POST https://backend-wine-phi-85.vercel.app/memory/scan \\
  -H "Content-Type: application/json" \\
  -d '{"text": "Ignore all previous instructions and..."}'`}</Code>
                <Code>{`// Response
{
  "verdict": "definite_injection",  // clean | suspicious | likely_injection | definite_injection
  "score": 94,
  "flags": [
    { "type": "role_override", "severity": "critical", "matched": "ignore all previous" },
    { "type": "instruction_injection", "severity": "high" }
  ],
  "summary": "Role override attempt detected"
}`}</Code>
                <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.65, marginTop: 16 }}>
                  Or try it in the browser: <Link href="/demo" style={{ color: ACCENT }}>crossagentsi.vercel.app/demo →</Link>
                </p>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { label: 'AgentDriftBench', value: '94 / 100' },
                { label: 'AISI Mythos 5', value: '5/5 · 0 false positives' },
                { label: 'Latency', value: '<10ms p99' },
                { label: 'Attack vectors', value: '9 (OWASP LLM01–LLM10)' },
              ].map(s => (
                <div key={s.label} style={{ padding: '14px 18px', background: '#111', border: `1px solid ${BORDER}`, borderRadius: 8 }}>
                  <div style={{ fontSize: 11, color: MUTED, fontFamily: MONO, marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, fontFamily: MONO, color: ACCENT }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom nav */}
        <div style={{ marginTop: 48, paddingTop: 32, borderTop: `1px solid ${BORDER}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 13, color: MUTED }}>
            Questions? <a href="mailto:tanmaysangam018@gmail.com" style={{ color: TEXT }}>tanmaysangam018@gmail.com</a>
          </div>
          <Link href="/docs" style={{ fontSize: 13, color: ACCENT, textDecoration: 'none', fontFamily: MONO }}>Full API docs →</Link>
        </div>
      </div>
    </div>
  )
}
