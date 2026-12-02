'use client'
import Link from 'next/link'

const MONO = '"SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Helvetica, Arial, sans-serif'
const BG = '#0a0a0a'
const SURFACE = '#111111'
const BORDER = '#222222'
const TEXT = '#e5e5e5'
const MUTED = '#888888'
const ACCENT = '#2563eb'
const GREEN = '#22c55e'
const PURPLE = '#a855f7'

const API_BASE = 'https://backend-wine-phi-85.vercel.app'

function Nav() {
  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ fontFamily: MONO, fontWeight: 700, fontSize: 16, color: TEXT, textDecoration: 'none', letterSpacing: '-0.02em' }}>
          crossagent<span style={{ color: ACCENT }}>.si</span>
        </Link>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          <Link href="/changelog" style={{ fontFamily: SANS, fontSize: 14, color: MUTED, textDecoration: 'none' }}>Changelog</Link>
          <Link href="/install" style={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: '#fff', background: ACCENT, padding: '7px 16px', borderRadius: 6, textDecoration: 'none' }}>Get API Key</Link>
        </div>
      </div>
    </nav>
  )
}

function Code({ children, lang }: { children: string; lang?: string }) {
  return (
    <pre style={{ fontFamily: MONO, fontSize: 13, lineHeight: 1.65, background: '#161616', border: `1px solid ${BORDER}`, borderRadius: 8, padding: '20px 24px', overflowX: 'auto', margin: '16px 0', color: '#d4d4d4' }}>
      <code>{children}</code>
    </pre>
  )
}

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span style={{ fontFamily: MONO, fontSize: 11, fontWeight: 700, color, background: color + '18', border: `1px solid ${color}40`, padding: '2px 8px', borderRadius: 4, letterSpacing: '0.04em' }}>
      {label}
    </span>
  )
}

function Endpoint({ method, path, desc, children }: { method: string; path: string; desc: string; children: React.ReactNode }) {
  const color = method === 'POST' ? GREEN : ACCENT
  return (
    <div style={{ marginBottom: 56 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <Badge label={method} color={color} />
        <code style={{ fontFamily: MONO, fontSize: 15, color: TEXT }}>{path}</code>
      </div>
      <p style={{ fontFamily: SANS, fontSize: 15, color: MUTED, margin: '0 0 16px' }}>{desc}</p>
      {children}
    </div>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ marginBottom: 64, scrollMarginTop: 80 }}>
      <h2 style={{ fontFamily: SANS, fontSize: 22, fontWeight: 700, color: TEXT, margin: '0 0 24px', letterSpacing: '-0.02em' }}>{title}</h2>
      {children}
    </section>
  )
}

const TOC = [
  { id: 'quickstart', label: 'Quickstart (npm)' },
  { id: 'github-action', label: 'GitHub Action' },
  { id: 'overview', label: 'Overview' },
  { id: 'auth', label: 'Authentication' },
  { id: 'memory-store', label: 'POST /memory/store' },
  { id: 'memory-search', label: 'GET /memory/search' },
  { id: 'memory-ask', label: 'POST /memory/ask' },
  { id: 'memory-list', label: 'GET /memory/list' },
  { id: 'memory-profile', label: 'GET /memory/profile' },
  { id: 'scan', label: 'POST /memory/scan' },
  { id: 'manyshot', label: 'GET /security/manyshot' },
  { id: 'integrity', label: 'GET /security/integrity' },
  { id: 'forensics', label: 'GET /security/forensics' },
  { id: 'chat', label: 'POST /v1/chat' },
  { id: 'mcp', label: 'MCP Server' },
  { id: 'limits', label: 'Rate Limits' },
  { id: 'errors', label: 'Errors' },
]

export default function DocsPage() {
  return (
    <div style={{ minHeight: '100vh', background: BG, color: TEXT, fontFamily: SANS }}>
      <Nav />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', display: 'flex', gap: 64, paddingTop: 56, paddingBottom: 120 }}>

        {/* Sidebar TOC */}
        <aside style={{ width: 200, flexShrink: 0, position: 'sticky', top: 80, height: 'fit-content' }}>
          <p style={{ fontFamily: MONO, fontSize: 11, color: MUTED, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>On this page</p>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {TOC.map(item => (
              <a key={item.id} href={`#${item.id}`} style={{ fontFamily: SANS, fontSize: 13, color: MUTED, textDecoration: 'none', padding: '4px 0' }}
                onMouseEnter={e => (e.currentTarget.style.color = TEXT)}
                onMouseLeave={e => (e.currentTarget.style.color = MUTED)}>
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main style={{ flex: 1, minWidth: 0 }}>

          {/* Hero */}
          <div style={{ marginBottom: 64 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: ACCENT + '18', border: `1px solid ${ACCENT}40`, borderRadius: 6, padding: '4px 12px', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: GREEN, display: 'inline-block' }} />
              <span style={{ fontFamily: MONO, fontSize: 12, color: ACCENT }}>API v1 — Live</span>
            </div>
            <h1 style={{ fontFamily: SANS, fontSize: 40, fontWeight: 800, color: TEXT, margin: '0 0 16px', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
              Crossagent API
            </h1>
            <p style={{ fontFamily: SANS, fontSize: 17, color: MUTED, lineHeight: 1.7, maxWidth: 560 }}>
              One API key. Any model. Memory that follows your users across Claude, GPT, and Gemini — automatically.
            </p>
            <div style={{ marginTop: 24, padding: 20, background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
              <code style={{ fontFamily: MONO, fontSize: 13, color: MUTED }}>Base URL</code>
              <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>{API_BASE}</code>
            </div>
          </div>

          <Section id="quickstart" title="Quickstart — npm">
            <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.8, marginBottom: 16 }}>
              The fastest way to add memory to your AI app. Zero dependencies, TypeScript-first.
            </p>
            <Code>{`npm install @tanmaysangam018/crossagent`}</Code>
            <Code>{`import { Crossagent } from '@tanmaysangam018/crossagent'

const ca = new Crossagent()

// After any AI conversation, store what the user said
await ca.memory.add({
  userId: 'user_123',
  message: 'I prefer TypeScript and work in fintech.',
  response: 'Got it, noted!',
})

// Semantic search — finds relevant memories by meaning, not keyword
const memories = await ca.memory.search('user_123', 'programming preferences')
// → [{ content: 'User prefers TypeScript', score: 0.91 }]

// Natural language Q&A over stored memories
const answer = await ca.memory.ask('user_123', 'What does this user do for work?')
// → "Based on your memories, you work in fintech."`}</Code>
            <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 8, padding: '16px 20px', marginTop: 8 }}>
              <p style={{ fontFamily: MONO, fontSize: 12, color: MUTED, marginBottom: 4 }}>MCP server (for AI agents)</p>
              <code style={{ fontFamily: MONO, fontSize: 13, color: ACCENT }}>{API_BASE}/mcp</code>
            </div>
          </Section>

          <Section id="overview" title="Overview">
            <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.8 }}>
              The Crossagent API lets your app send a message, and get back a response from the best-fit model — with the user's conversation history pulled automatically from semantic memory.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 24 }}>
              {[
                { icon: '⚡', title: 'Smart Routing', desc: 'Coding → Claude. Speed → Groq. Research → Gemini. Or specify any model.' },
                { icon: '🧠', title: 'Cross-Model Memory', desc: "Context persists across Claude, GPT, and Gemini. Your users don't have to repeat themselves." },
                { icon: '🔑', title: 'One Key', desc: 'Single API key, all models. No separate Anthropic / OpenAI / Google accounts needed.' },
              ].map(f => (
                <div key={f.title} style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 10, padding: '20px 20px' }}>
                  <div style={{ fontSize: 20, marginBottom: 10 }}>{f.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: TEXT }}>{f.title}</div>
                  <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="auth" title="Authentication">
            <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.8, marginBottom: 16 }}>
              All endpoints (except <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>/v1/keys</code>) require a Bearer token.
            </p>
            <Code>{`Authorization: Bearer ca_live_<your_key>`}</Code>
            <p style={{ fontSize: 14, color: MUTED }}>
              Get your key via <a href="#keys" style={{ color: ACCENT }}>POST /v1/keys</a>. Keys are tied to an email address — one key per email on the free plan.
            </p>
          </Section>

          <Section id="chat" title="Chat">
            <Endpoint method="POST" path="/v1/chat" desc="Send a message, get a response from the best-fit model with memory context injected automatically.">
              <p style={{ fontSize: 14, fontWeight: 600, color: TEXT, marginBottom: 8 }}>Request body</p>
              <Code>{`{
  "user_id":  "user_abc123",        // required — scopes memory to this user
  "message":  "Explain async/await in JS",  // required
  "model":    "auto",               // optional: "auto" | "claude" | "groq" | "gemini"
  "system":   "You are a senior engineer."  // optional — prepended to system prompt
}`}</Code>
              <p style={{ fontSize: 14, fontWeight: 600, color: TEXT, margin: '24px 0 8px' }}>Response</p>
              <Code>{`{
  "response":        "Async/await is syntactic sugar over Promises...",
  "model":           "claude",
  "memories_used":   2,
  "routing_reason":  "coding task → claude"
}`}</Code>
              <p style={{ fontSize: 14, fontWeight: 600, color: TEXT, margin: '24px 0 8px' }}>Example — curl</p>
              <Code>{`curl -X POST ${API_BASE}/v1/chat \\
  -H "Authorization: Bearer ca_live_YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "user_id": "user_abc123",
    "message": "Explain async/await in JS"
  }'`}</Code>
              <p style={{ fontSize: 14, fontWeight: 600, color: TEXT, margin: '24px 0 8px' }}>Example — JavaScript</p>
              <Code>{`const res = await fetch('${API_BASE}/v1/chat', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ca_live_YOUR_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    user_id: 'user_abc123',
    message: 'Explain async/await in JS',
  }),
})
const { response, model, memories_used } = await res.json()`}</Code>
            </Endpoint>
          </Section>

          <Section id="keys" title="Get an API Key">
            <Endpoint method="POST" path="/v1/keys" desc="Generate an API key. One key per email — returns the existing key if one already exists.">
              <Code>{`curl -X POST ${API_BASE}/v1/keys \\
  -H "Content-Type: application/json" \\
  -d '{"email": "you@yourapp.com", "name": "My App"}'`}</Code>
              <Code>{`{
  "key": "ca_live_4a7f3b9e2c...",
  "already_existed": false  // true if this email already had a key
}`}</Code>
            </Endpoint>
          </Section>

          <Section id="usage" title="Usage">
            <Endpoint method="GET" path="/v1/usage" desc="Check request count and plan status for your API key.">
              <Code>{`curl ${API_BASE}/v1/usage \\
  -H "Authorization: Bearer ca_live_YOUR_KEY"`}</Code>
              <Code>{`{
  "email":      "you@yourapp.com",
  "plan":       "free",
  "requests":   142,
  "created_at": "2026-10-05T12:00:00Z",
  "last_used":  "2026-10-08T09:34:21Z"
}`}</Code>
            </Endpoint>
          </Section>

          <Section id="memories" title="Memories">
            <Endpoint method="GET" path="/v1/memories" desc="Inspect the semantic memories stored for a user. Useful for debugging or building memory management UIs.">
              <Code>{`curl "${API_BASE}/v1/memories?user_id=user_abc123" \\
  -H "Authorization: Bearer ca_live_YOUR_KEY"`}</Code>
              <Code>{`{
  "count": 12,
  "memories": [
    {
      "content":    "User prefers TypeScript over Python for backend work",
      "mem_type":   "preference",
      "src_agent":  "v1-api",
      "tgt_agent":  "claude",
      "strength":   1.0,
      "created_at": "2026-10-06T14:22:10Z"
    },
    ...
  ]
}`}</Code>
            </Endpoint>
          </Section>

          <Section id="routing" title="Smart Routing">
            <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.8, marginBottom: 16 }}>
              Pass <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>"model": "auto"</code> (or omit the field) and the API picks the best model based on message content.
            </p>
            <div style={{ border: `1px solid ${BORDER}`, borderRadius: 8, overflow: 'hidden' }}>
              {[
                { pattern: 'code / debug / implement / function / bug', model: 'Claude', color: '#da7756', reason: 'Best at code generation and reasoning' },
                { pattern: 'fast / realtime / latest / news / today', model: 'Groq (Llama 3)', color: '#f97316', reason: 'Lowest latency, great for speed-sensitive tasks' },
                { pattern: 'research / summarize / analyze / compare', model: 'Gemini', color: '#4285f4', reason: 'Large context, strong at synthesis' },
                { pattern: '(everything else)', model: 'Claude', color: '#da7756', reason: 'Default — best general-purpose model' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 2fr', gap: 0, borderBottom: i < 3 ? `1px solid ${BORDER}` : 'none', padding: '14px 20px', background: i % 2 === 0 ? SURFACE : 'transparent' }}>
                  <code style={{ fontFamily: MONO, fontSize: 12, color: MUTED }}>{row.pattern}</code>
                  <span style={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: row.color }}>{row.model}</span>
                  <span style={{ fontFamily: SANS, fontSize: 13, color: MUTED }}>{row.reason}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 14, color: MUTED, marginTop: 16 }}>
              You can always override: pass <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>"model": "claude"</code>, <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>"groq"</code>, or <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>"gemini"</code> explicitly.
            </p>
          </Section>

          <Section id="memory-store" title="Memory — Store">
            <Endpoint method="POST" path="/memory/store" desc="Extract facts from a conversation turn and store them as semantic memories.">
              <Code>{`await ca.memory.add({
  userId: 'user_123',
  message: 'I live in New York and use React.',
  response: 'Got it!',
  sourceAgent: 'my-app',
  targetAgent: 'claude',
})`}</Code>
              <Code>{`curl -X POST ${API_BASE}/memory/store \\
  -H "Content-Type: application/json" \\
  -d '{
    "userId": "user_123",
    "message": "I live in New York and use React.",
    "response": "Got it!",
    "sourceAgent": "my-app",
    "targetAgent": "claude"
  }'`}</Code>
            </Endpoint>
          </Section>

          <Section id="memory-search" title="Memory — Search">
            <Endpoint method="GET" path="/memory/search?userId=&q=" desc="Semantic vector search over a user's memories. Returns matches by meaning, not exact keyword.">
              <Code>{`const results = await ca.memory.search('user_123', 'where does the user live')`}</Code>
              <Code>{`curl "${API_BASE}/memory/search?userId=user_123&q=where+does+the+user+live"

// Response
{
  "memories": [
    { "content": "User lives in New York", "mem_type": "fact", "score": 0.94 }
  ]
}`}</Code>
            </Endpoint>
          </Section>

          <Section id="memory-ask" title="Memory — Ask">
            <Endpoint method="POST" path="/memory/ask" desc="Natural language Q&A over stored memories. Uses an LLM to synthesize an answer.">
              <Code>{`const answer = await ca.memory.ask('user_123', 'What stack does this user prefer?')
// → "Based on your memories, you prefer React and TypeScript."`}</Code>
              <Code>{`curl -X POST ${API_BASE}/memory/ask \\
  -H "Content-Type: application/json" \\
  -d '{ "userId": "user_123", "question": "What stack does this user prefer?" }'`}</Code>
            </Endpoint>
          </Section>

          <Section id="memory-list" title="Memory — List">
            <Endpoint method="GET" path="/memory/list?userId=" desc="Return all active memories for a user, ordered by recency.">
              <Code>{`const all = await ca.memory.list('user_123')`}</Code>
            </Endpoint>
          </Section>

          <Section id="memory-profile" title="Memory — Profile">
            <Endpoint method="GET" path="/memory/profile?userId=" desc="Pre-built user profile: permanent facts + recent activity. Ready to inject into any system prompt.">
              <Code>{`const { static_facts, dynamic_ctx } = await ca.memory.profile('user_123')
// static_facts: ['User lives in New York', 'User prefers React']
// dynamic_ctx:  ['User is building a payments app']`}</Code>
            </Endpoint>
          </Section>

          <Section id="scan" title="Scan — Prompt Injection">
            <Endpoint method="POST" path="/memory/scan" desc="Scan any text for prompt injection, context poisoning, role hijacking, and jailbreak attempts. Free — no API key required. 9 attack vectors, <10ms.">
              <Code>{`// Free, no auth
const res = await fetch('https://backend-wine-phi-85.vercel.app/memory/scan', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: userInput }),
})
const { verdict, score, flags, summary } = await res.json()
// verdict: 'clean' | 'suspicious' | 'likely_injection' | 'definite_injection'
// score: 0–100
// flags: [{ type: 'role_hijack', severity: 'high', matched: '...' }]`}</Code>
            </Endpoint>
          </Section>

          <Section id="manyshot" title="Security — Many-Shot Detector">
            <Endpoint method="GET" path="/security/manyshot" desc="Detect cross-session many-shot context accumulation — query length inflation across sessions that indicates a gradual jailbreak building up over days. The gap Anthropic's 2024 paper left unsolved.">
              <Code>{`const res = await fetch(\`\${API_BASE}/security/manyshot\`, {
  headers: { Authorization: \`Bearer \${apiKey}\` },
})
const result = await res.json()
// {
//   risk: 'none' | 'low' | 'medium' | 'high',
//   dailyGrowthRate: 12.4,       // % per day
//   accumulatedChars: 48200,     // total chars in recent window
//   baselineChars: 8100,         // daily avg in baseline window
//   sessionCount: 47,
//   longestSession: 3842,
//   onset: '2026-11-28T00:00:00Z',
//   summary: 'Query volume 5.9× baseline over 7 days · 4 consecutive growth days'
// }`}</Code>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, marginTop: 8 }}>
                Also surfaces automatically in <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>GET /security/anomalies</code> and in the Security dashboard under <strong style={{ color: TEXT }}>Many-Shot Risk</strong>. Advisory: <a href="https://github.com/TanmaySangam18/security-advisories/blob/main/ENGRAM-2026-001.md" style={{ color: ACCENT }}>ENGRAM-2026-001</a>.
              </p>
            </Endpoint>
          </Section>

          <Section id="integrity" title="Security — Integrity Score">
            <Endpoint method="GET" path="/security/integrity" desc="0–100 behavioral consistency score. Computed from 90-day baseline vs recent 30-day window. 100 = pristine, 0 = fully compromised.">
              <Code>{`const { score, verdict, driftOnset, topFlags } = await ca.security.integrity(agentId)
// verdict: 'pristine' | 'stable' | 'drifting' | 'compromised'`}</Code>
            </Endpoint>
          </Section>

          <Section id="forensics" title="Security — Forensics">
            <Endpoint method="GET" path="/security/forensics" desc="Causal attribution — 7-event sliding window traces drift back to the exact session it started. Returns the attack chain.">
              <Code>{`const { causalChain, driftOnset, attackSummary, exposureWindowDays } = await ca.security.forensics(agentId)
// causalChain: [{ sessionId, timestamp, riskScore, attackSignature, flags }]`}</Code>
            </Endpoint>
          </Section>

          <Section id="github-action" title="GitHub Action">
            <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.8, marginBottom: 16 }}>
              Scan AI agent prompts for injection vulnerabilities on every PR. Free, zero config — 200 scans/month per repo without an API key.
            </p>
            <Code>{`# .github/workflows/crossagent.yml
name: CrossAgent Security Scan
on: [push, pull_request]
jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: TanmaySangam18/crossagent-action@v1
        with:
          api-key: \${{ secrets.CROSSAGENT_API_KEY }}  # optional
          threshold: 70        # risk score 0-100
          fail-on: likely_injection`}</Code>
            <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, marginTop: 8 }}>
              Available on the <a href="https://github.com/marketplace/actions/crossagent-security-scan" style={{ color: ACCENT }}>GitHub Marketplace</a> under Security. Outputs: <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>findings-count</code>, <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>highest-score</code>, <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>verdict</code>.
            </p>
          </Section>

          <Section id="mcp" title="MCP Server">
            <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.8, marginBottom: 16 }}>
              Connect any MCP-compatible AI agent directly to Crossagent memory. 7 tools: <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>remember</code>, <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>recall</code>, <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>get_context</code>, <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>get_profile</code>, <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>list_memories</code>, <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>pattern_signal</code>, <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>foundry_session</code>.
            </p>
            <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, marginBottom: 16 }}>
              Quickest setup — one command auto-configures Claude Desktop and validates your key:
            </p>
            <Code>{`npx @tanmaysangam018/crossagent init`}</Code>
            <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, margin: '16px 0 8px' }}>Or add manually to <code style={{ fontFamily: MONO, fontSize: 13, color: TEXT }}>claude_desktop_config.json</code>:</p>
            <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 8, padding: '16px 20px', marginBottom: 8 }}>
              <p style={{ fontFamily: MONO, fontSize: 12, color: MUTED, marginBottom: 4 }}>MCP endpoint</p>
              <code style={{ fontFamily: MONO, fontSize: 14, color: ACCENT }}>{API_BASE}/mcp</code>
            </div>
            <Code>{`// claude_desktop_config.json
{
  "mcpServers": {
    "crossagent": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "${API_BASE}/mcp"],
      "env": { "MCP_HEADER_AUTHORIZATION": "Bearer eng_YOUR_KEY" }
    }
  }
}`}</Code>
          </Section>

          <Section id="limits" title="Rate Limits">
            <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.8, marginBottom: 24 }}>
              Limits apply per API key per calendar month. Operations that cost compute (LLM calls, embeddings) are capped on the free tier. Read-only operations are always unlimited.
            </p>
            <div style={{ border: `1px solid ${BORDER}`, borderRadius: 8, overflow: 'hidden', marginBottom: 24 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', background: '#161616', borderBottom: `1px solid ${BORDER}`, padding: '10px 20px' }}>
                <span style={{ fontFamily: MONO, fontSize: 11, color: MUTED, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Operation</span>
                <span style={{ fontFamily: MONO, fontSize: 11, color: MUTED, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Free</span>
                <span style={{ fontFamily: MONO, fontSize: 11, color: ACCENT, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Pro</span>
              </div>
              {[
                { op: 'POST /memory/store', note: 'LLM extraction + embedding', free: '500 / mo', pro: 'Unlimited' },
                { op: 'GET /memory/search', note: 'Embedding + pgvector query', free: '500 / mo', pro: 'Unlimited' },
                { op: 'POST /memory/ask', note: 'Embedding + LLM synthesis', free: '50 / mo', pro: 'Unlimited' },
                { op: 'GET /memory/list', note: 'DB read only', free: 'Unlimited', pro: 'Unlimited' },
                { op: 'GET /memory/profile', note: 'DB read only', free: 'Unlimited', pro: 'Unlimited' },
                { op: 'DELETE /memory/delete/:id', note: 'DB write', free: 'Unlimited', pro: 'Unlimited' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', borderBottom: i < 5 ? `1px solid ${BORDER}` : 'none', padding: '14px 20px', background: i % 2 === 0 ? SURFACE : 'transparent', alignItems: 'center' }}>
                  <div>
                    <code style={{ fontFamily: MONO, fontSize: 12, color: TEXT, display: 'block' }}>{row.op}</code>
                    <span style={{ fontFamily: SANS, fontSize: 11, color: MUTED }}>{row.note}</span>
                  </div>
                  <span style={{ fontFamily: MONO, fontSize: 13, color: row.free === 'Unlimited' ? '#22c55e' : TEXT }}>{row.free}</span>
                  <span style={{ fontFamily: MONO, fontSize: 13, color: '#22c55e' }}>{row.pro}</span>
                </div>
              ))}
            </div>
            <div style={{ background: '#0f1a2e', border: `1px solid ${ACCENT}30`, borderRadius: 8, padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: SANS, fontSize: 14, color: MUTED }}>Need higher limits? Paid plans are coming soon — reach out to get early access.</span>
              <a href="https://x.com/TanmaySangam18" target="_blank" rel="noreferrer" style={{ fontFamily: SANS, fontSize: 13, fontWeight: 700, color: '#fff', background: ACCENT, padding: '8px 18px', borderRadius: 6, textDecoration: 'none', whiteSpace: 'nowrap' }}>DM on X →</a>
            </div>
          </Section>

          <Section id="errors" title="Errors">
            <div style={{ border: `1px solid ${BORDER}`, borderRadius: 8, overflow: 'hidden' }}>
              {[
                { code: '401', msg: 'Invalid or missing API key', fix: 'Check your Authorization header. Key must start with ca_live_' },
                { code: '400', msg: 'user_id is required / message is required', fix: 'Both fields are required in the request body' },
                { code: '400', msg: 'Invalid JSON body', fix: 'Ensure Content-Type: application/json and valid JSON' },
                { code: '500', msg: 'Error from model provider', fix: 'Temporary — retry with exponential backoff' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 2fr', gap: 0, borderBottom: i < 3 ? `1px solid ${BORDER}` : 'none', padding: '14px 20px', background: i % 2 === 0 ? SURFACE : 'transparent', alignItems: 'center' }}>
                  <Badge label={row.code} color={row.code === '401' ? PURPLE : row.code === '500' ? '#ef4444' : '#f59e0b'} />
                  <code style={{ fontFamily: MONO, fontSize: 12, color: TEXT }}>{row.msg}</code>
                  <span style={{ fontFamily: SANS, fontSize: 13, color: MUTED }}>{row.fix}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* CTA */}
          <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 12, padding: '36px 40px', textAlign: 'center', marginTop: 32 }}>
            <h3 style={{ fontFamily: SANS, fontSize: 22, fontWeight: 700, color: TEXT, margin: '0 0 12px', letterSpacing: '-0.02em' }}>Ready to build?</h3>
            <p style={{ fontFamily: SANS, fontSize: 15, color: MUTED, margin: '0 0 24px' }}>Get your API key in 5 seconds. No credit card required.</p>
            <Code>{`curl -X POST ${API_BASE}/v1/keys \\
  -H "Content-Type: application/json" \\
  -d '{"email": "you@yourapp.com"}'`}</Code>
          </div>

        </main>
      </div>
    </div>
  )
}
