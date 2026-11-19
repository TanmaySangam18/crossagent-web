'use client'
import Link from 'next/link'

const CONFIG = `{
  "mcpServers": {
    "palantir": {
      "command": "npx",
      "args": ["@palantir/mcp", "--profile", "your-profile"],
      "env": { "FOUNDRY_URL": "https://your-stack.palantirfoundry.com" }
    },
    "engram": {
      "url": "https://backend-wine-phi-85.vercel.app/mcp",
      "type": "http",
      "headers": {
        "Authorization": "Bearer eng_your_key_here"
      }
    }
  }
}`

const WHAT_PALANTIR_GIVES = [
  'Live Foundry dataset access in Claude',
  'Ontology object queries',
  'Pipeline + workflow triggers',
  'AIP function execution',
]

const WHAT_ENGRAM_ADDS = [
  'Memory that persists after the session closes',
  'Pattern signal: how YOU query Foundry over time',
  'Cross-session intelligence — what you asked last week informs today',
  'Anomaly detection: when your query pattern breaks',
  'Prediction: what dataset you\'ll need before you ask',
]

const TOOLS = [
  {
    name: 'foundry_session',
    color: '#7c3aed',
    desc: 'Records what dataset you queried and what insight you derived. Builds your Foundry intelligence profile session by session.',
    example: 'foundry_session(dataset="flight_risk_model", query_intent="evaluating threat vectors in sector 7", insight="anomaly spike on Tuesday correlated with personnel access logs")',
  },
  {
    name: 'pattern_signal',
    color: '#22c55e',
    desc: 'Returns your cognitive fingerprint across all Foundry sessions — dominant data domain, velocity, and prediction of your next query direction.',
    example: 'pattern_signal() → "Dominant: counterintelligence datasets (34 sessions). Accelerating. Prediction: you are about to pivot to network analysis."',
  },
  {
    name: 'get_context',
    color: '#059669',
    desc: 'Injects your full Foundry session history as a pattern-aware context block. Claude enters every session already knowing your analysis trajectory.',
    example: 'get_context(prompt="reviewing sector 7 anomalies") → PATTERN SIGNAL + relevant past Foundry sessions',
  },
  {
    name: 'recall',
    color: '#ea580c',
    desc: 'Semantic search across all past Foundry sessions. "What did I find about network anomalies last month?" — answered instantly.',
    example: 'recall(query="network anomaly correlations") → returns your past findings from Foundry, ranked by relevance',
  },
]

export default function PalantirIntegrationPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#08080b', color: '#e5e5e5', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Nav */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1e1e1e' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: '#fff', fontFamily: '"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, monospace', fontSize: 15, fontWeight: 600 }}>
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

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '80px 48px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: '#1a1a2e', border: '1px solid #2a2a4a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>🛡</div>
            <div style={{ fontSize: 24, color: '#555' }}>+</div>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: '#0d1a0d', border: '1px solid #1a3a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: 13, fontWeight: 700, color: '#4ade80' }}>eng</div>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#7c3aed', fontFamily: 'monospace', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Integration</div>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: '#fff', margin: 0, letterSpacing: '-0.5px' }}>Palantir AIP + Engram</h1>
          </div>
        </div>

        {/* The gap */}
        <div style={{ padding: '32px 36px', background: '#0f0f14', border: '1px solid #1e1e2e', borderRadius: 14, marginBottom: 48 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 16, letterSpacing: '-0.3px' }}>
            Palantir gives Claude the data.<br />Engram gives Claude the memory.
          </h2>
          <p style={{ fontSize: 15, color: '#888', lineHeight: 1.7, margin: 0 }}>
            When an analyst uses <strong style={{ color: '#ccc' }}>palantir-mcp</strong>, Claude gets live access to Foundry datasets, ontology objects, and AIP functions. But when the session closes, Claude forgets everything. Tomorrow the analyst starts from zero.
          </p>
          <p style={{ fontSize: 15, color: '#888', lineHeight: 1.7, margin: '12px 0 0' }}>
            Engram runs alongside palantir-mcp as a second MCP server. Every Foundry session is recorded. Patterns emerge across sessions. The analyst's query trajectory is decoded. Claude enters every new session already knowing where the investigation has been — and where it's heading.
          </p>
        </div>

        {/* What each gives */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 48 }}>
          <div style={{ padding: '24px 28px', background: '#0f0f14', border: '1px solid #1e1e2e', borderRadius: 12 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#7c3aed', fontFamily: 'monospace', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>palantir-mcp gives Claude</div>
            {WHAT_PALANTIR_GIVES.map(f => (
              <div key={f} style={{ display: 'flex', gap: 10, marginBottom: 10, fontSize: 13, color: '#888' }}>
                <span style={{ color: '#7c3aed', flexShrink: 0 }}>◈</span> {f}
              </div>
            ))}
          </div>
          <div style={{ padding: '24px 28px', background: '#0f0f14', border: '1px solid #22c55e22', borderRadius: 12 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#22c55e', fontFamily: 'monospace', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>Engram adds on top</div>
            {WHAT_ENGRAM_ADDS.map(f => (
              <div key={f} style={{ display: 'flex', gap: 10, marginBottom: 10, fontSize: 13, color: '#888' }}>
                <span style={{ color: '#22c55e', flexShrink: 0 }}>+</span> {f}
              </div>
            ))}
          </div>
        </div>

        {/* Setup */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 24, letterSpacing: '-0.3px' }}>Setup in 3 steps</h2>

          {[
            {
              step: '01',
              title: 'Get your Engram API key',
              desc: 'Sign in at crossagent.si → Dashboard → API Keys → Generate key. Starts with eng_',
              link: '/dashboard',
              linkLabel: 'Get API key →',
            },
            {
              step: '02',
              title: 'Add both servers to Claude Desktop',
              desc: 'Open ~/Library/Application Support/Claude/claude_desktop_config.json and add both MCP servers:',
              code: CONFIG,
            },
            {
              step: '03',
              title: 'Start a Foundry session',
              desc: 'Open Claude Desktop. Run get_context first — Engram injects your pattern signal. Use palantir-mcp tools normally. At the end of your session, run foundry_session to record what you found.',
            },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
              <div style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 800, color: '#333', paddingTop: 2, flexShrink: 0, width: 24 }}>{s.step}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 6 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: '#666', marginBottom: s.code ? 12 : 0, lineHeight: 1.6 }}>{s.desc}</div>
                {s.code && (
                  <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 10, overflow: 'hidden' }}>
                    <div style={{ padding: '10px 16px', borderBottom: '1px solid #1a1a1a', fontSize: 11, color: '#444', fontFamily: 'monospace' }}>claude_desktop_config.json</div>
                    <pre style={{ padding: '16px 20px', fontSize: 12, lineHeight: 1.7, color: '#a6e3a1', margin: 0, overflowX: 'auto', fontFamily: 'monospace' }}>{s.code}</pre>
                  </div>
                )}
                {s.link && (
                  <Link href={s.link} style={{ fontSize: 13, color: '#7c3aed', textDecoration: 'none', fontWeight: 600 }}>{s.linkLabel}</Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Tools */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 24, letterSpacing: '-0.3px' }}>Engram tools for Foundry analysts</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {TOOLS.map(tool => (
              <div key={tool.name} style={{ padding: '20px 24px', background: '#0f0f14', border: '1px solid #1e1e1e', borderLeft: `3px solid ${tool.color}`, borderRadius: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <code style={{ fontSize: 13, fontWeight: 700, color: tool.color, fontFamily: 'monospace' }}>{tool.name}()</code>
                </div>
                <p style={{ fontSize: 13, color: '#888', margin: '0 0 10px', lineHeight: 1.5 }}>{tool.desc}</p>
                <div style={{ background: '#0a0a0a', borderRadius: 6, padding: '10px 14px', fontSize: 11, color: '#555', fontFamily: 'monospace', lineHeight: 1.6 }}>
                  {tool.example}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What this unlocks */}
        <div style={{ padding: '32px 36px', background: 'linear-gradient(135deg, #0d0d1a, #0f0f14)', border: '1px solid #2a2a4a', borderRadius: 14, marginBottom: 48 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#7c3aed', fontFamily: 'monospace', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>What this unlocks</div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 16 }}>Palantir knows what's in the data.<br />Engram knows how you think about it.</h3>
          <p style={{ fontSize: 14, color: '#888', lineHeight: 1.7, margin: 0 }}>
            After 50 Foundry sessions, Engram knows which data domains you gravitate toward, which ontology objects you correlate most often, and when your query pattern is about to shift. That's not Palantir's intelligence about the world — it's intelligence about <em style={{ color: '#ccc', fontStyle: 'normal' }}>how you use Palantir</em>. That's the gap. That's what we filled.
          </p>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <Link href="/install" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', background: '#22c55e', color: '#000', borderRadius: 10, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>
            Get your Engram API key free →
          </Link>
          <div style={{ marginTop: 12, fontSize: 12, color: '#888' }}>No credit card. Works with any Palantir AIP stack.</div>
        </div>

      </div>
    </div>
  )
}
