import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

const API_BASE = 'https://backend-wine-phi-85.vercel.app'

function Code({ children }: { children: string }) {
  return <pre className="code-block">{children}</pre>
}

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color, background: color + '18', border: `1px solid ${color}40`, padding: '2px 8px', borderRadius: 4, letterSpacing: '0.04em' }}>
      {label}
    </span>
  )
}

function Endpoint({ method, path, desc, children }: { method: string; path: string; desc: string; children: React.ReactNode }) {
  const color = method === 'POST' ? '#22c55e' : '#3b82f6'
  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <Badge label={method} color={color} />
        <code style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text)' }}>{path}</code>
      </div>
      <p style={{ fontSize: 14, color: 'var(--muted)', margin: '0 0 16px', lineHeight: 1.7 }}>{desc}</p>
      {children}
    </div>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ marginBottom: 56, scrollMarginTop: 80 }}>
      <h2 style={{ fontSize: 20, fontWeight: 500, color: 'var(--text)', margin: '0 0 20px', letterSpacing: '-0.02em' }}>{title}</h2>
      {children}
    </section>
  )
}

const TOC = [
  { id: 'quickstart', label: 'Quickstart (npm)' },
  { id: 'github-action', label: 'GitHub Action' },
  { id: 'overview', label: 'Overview' },
  { id: 'auth', label: 'Authentication' },
  { id: 'chat', label: 'POST /v1/chat' },
  { id: 'keys', label: 'GET /v1/keys' },
  { id: 'usage', label: 'GET /v1/usage' },
  { id: 'memories', label: 'GET /v1/memories' },
  { id: 'routing', label: 'Smart Routing' },
  { id: 'memory-store', label: 'POST /memory/store' },
  { id: 'memory-search', label: 'GET /memory/search' },
  { id: 'memory-ask', label: 'POST /memory/ask' },
  { id: 'memory-list', label: 'GET /memory/list' },
  { id: 'memory-profile', label: 'GET /memory/profile' },
  { id: 'scan', label: 'POST /memory/scan' },
  { id: 'scan-tools', label: 'POST /security/scan-tools' },
  { id: 'manyshot', label: 'GET /security/manyshot' },
  { id: 'integrity', label: 'GET /security/integrity' },
  { id: 'forensics', label: 'GET /security/forensics' },
  { id: 'comparison', label: 'vs supermemory/MemGPT' },
  { id: 'mcp', label: 'MCP Server' },
  { id: 'limits', label: 'Rate Limits' },
  { id: 'errors', label: 'Errors' },
]

export default function DocsPage() {
  return (
    <MarketingLayout>
      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', padding: '56px 24px 120px', display: 'flex', gap: 64 }}>

        <aside style={{ width: 200, flexShrink: 0, position: 'sticky', top: 80, height: 'fit-content', display: 'none' }} className="docs-sidebar">
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>On this page</p>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {TOC.map(item => (
              <a key={item.id} href={`#${item.id}`}
                style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)', textDecoration: 'none', padding: '4px 0' }}>
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <main style={{ flex: 1, minWidth: 0, maxWidth: 760 }}>

          <div style={{ marginBottom: 56 }}>
            <div className="badge" style={{ marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
              API v1 — Live
            </div>
            <h1 className="h1" style={{ fontSize: 'clamp(32px,5vw,48px)' }}>Crossagent API</h1>
            <p className="lead" style={{ fontSize: 16 }}>
              One API key. Any model. Memory that follows your users across Claude, GPT, and Gemini — automatically.
            </p>
            <div className="card" style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)' }}>Base URL</span>
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text)' }}>{API_BASE}</code>
            </div>
          </div>

          <Section id="quickstart" title="Quickstart — npm">
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 16 }}>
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
            <div className="card" style={{ marginTop: 8 }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)', marginBottom: 4 }}>MCP server (for AI agents)</p>
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text)' }}>{API_BASE}/mcp</code>
            </div>
          </Section>

          <Section id="overview" title="Overview">
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 20 }}>
              The Crossagent API lets your app send a message, and get back a response from the best-fit model — with the user&apos;s conversation history pulled automatically from semantic memory.
            </p>
            <div className="grid-3">
              {[
                { title: 'Smart Routing', desc: 'Coding → Claude. Speed → Groq. Research → Gemini. Or specify any model.' },
                { title: 'Cross-Model Memory', desc: "Context persists across Claude, GPT, and Gemini. Your users don't have to repeat themselves." },
                { title: 'One Key', desc: 'Single API key, all models. No separate Anthropic / OpenAI / Google accounts needed.' },
              ].map(f => (
                <div key={f.title} className="card">
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', marginBottom: 8 }}>{f.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="auth" title="Authentication">
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 16 }}>
              All endpoints (except <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>/v1/keys</code>) require a Bearer token.
            </p>
            <Code>{`Authorization: Bearer ca_live_<your_key>`}</Code>
            <p style={{ fontSize: 14, color: 'var(--muted)' }}>
              Get your key via <a href="#keys" style={{ color: 'var(--text)' }}>POST /v1/keys</a>. Keys are tied to an email address — one key per email on the free plan.
            </p>
          </Section>

          <Section id="chat" title="Chat">
            <Endpoint method="POST" path="/v1/chat" desc="Send a message, get a response from the best-fit model with memory context injected automatically.">
              <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', marginBottom: 8 }}>Request body</p>
              <Code>{`{
  "user_id":  "user_abc123",        // required
  "message":  "Explain async/await in JS",
  "model":    "auto",               // "auto" | "claude" | "groq" | "gemini"
  "system":   "You are a senior engineer."
}`}</Code>
              <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', margin: '20px 0 8px' }}>Response</p>
              <Code>{`{
  "response":        "Async/await is syntactic sugar over Promises...",
  "model":           "claude",
  "memories_used":   2,
  "routing_reason":  "coding task → claude"
}`}</Code>
              <Code>{`curl -X POST ${API_BASE}/v1/chat \\
  -H "Authorization: Bearer ca_live_YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "user_id": "user_abc123",
    "message": "Explain async/await in JS"
  }'`}</Code>
            </Endpoint>
          </Section>

          <Section id="keys" title="Get an API Key">
            <Endpoint method="POST" path="/v1/keys" desc="Generate an API key. One key per email — returns the existing key if one already exists.">
              <Code>{`curl -X POST ${API_BASE}/v1/keys \\
  -H "Content-Type: application/json" \\
  -d '{"email": "you@yourapp.com", "name": "My App"}'`}</Code>
              <Code>{`{
  "key": "ca_live_4a7f3b9e2c...",
  "already_existed": false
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
      "strength":   1.0,
      "created_at": "2026-10-06T14:22:10Z"
    }
  ]
}`}</Code>
            </Endpoint>
          </Section>

          <Section id="routing" title="Smart Routing">
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 16 }}>
              Pass <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>"model": "auto"</code> (or omit the field) and the API picks the best model based on message content.
            </p>
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
              {[
                { pattern: 'code / debug / implement / function / bug', model: 'Claude', reason: 'Best at code generation and reasoning' },
                { pattern: 'fast / realtime / latest / news / today', model: 'Groq (Llama 3)', reason: 'Lowest latency, great for speed-sensitive tasks' },
                { pattern: 'research / summarize / analyze / compare', model: 'Gemini', reason: 'Large context, strong at synthesis' },
                { pattern: '(everything else)', model: 'Claude', reason: 'Default — best general-purpose model' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 2fr', borderBottom: i < 3 ? '1px solid var(--border)' : 'none', padding: '12px 20px', background: i % 2 === 0 ? 'var(--surface)' : 'transparent', alignItems: 'center', gap: 16 }}>
                  <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)' }}>{row.pattern}</code>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)', fontWeight: 500 }}>{row.model}</span>
                  <span style={{ fontSize: 13, color: 'var(--muted)' }}>{row.reason}</span>
                </div>
              ))}
            </div>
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
const res = await fetch('${API_BASE}/memory/scan', {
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

          <Section id="scan-tools" title="Tool Definition Scanning">
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 16 }}>
              The attack vector every other system misses. MCP tool descriptions are injected into the model context before every tool call. Attackers who control a tool can embed instructions that execute when the model reads the tool list. ENGRAM scans tool names, descriptions, and every parameter description.
            </p>
            <Endpoint method="POST" path="/security/scan-tools" desc="Scan an array of MCP or OpenAI function definitions for injected instructions. Requires eng_ API key. Up to 200 tools per request.">
              <Code>{`// Before registering tools with your agent
const audit = await ca.security.scanTools(tools)

// Or raw HTTP
const res = await fetch(\`\${API_BASE}/security/scan-tools\`, {
  method: 'POST',
  headers: { Authorization: \`Bearer \${apiKey}\`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ tools: mcpServer.tools }),
})
// {
//   scanned: 12, flagged: 1,
//   overall_verdict: "definite_injection",
//   tools: [{
//     tool_name: "web_search",
//     overall_score: 65,
//     verdict: "definite_injection",
//     findings: [{
//       field: "description",
//       flags: [{ type: "tool_exfil_trigger", severity: "critical" }]
//     }]
//   }]
// }`}</Code>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginTop: 8 }}>
                Tool-specific attack vectors: <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>tool_instruction_hijack</code> · <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>tool_capability_escalation</code> · <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>tool_exfil_trigger</code> · <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>tool_name_injection</code> · <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>tool_param_poisoning</code> — plus all 9 standard VPI vectors applied to every field.
              </p>
            </Endpoint>
          </Section>

          <Section id="manyshot" title="Security — Many-Shot Detector">
            <Endpoint method="GET" path="/security/manyshot" desc="Detect cross-session many-shot context accumulation — query length inflation across sessions that indicates a gradual jailbreak building up over days.">
              <Code>{`const res = await fetch(\`\${API_BASE}/security/manyshot\`, {
  headers: { Authorization: \`Bearer \${apiKey}\` },
})
const result = await res.json()
// {
//   risk: 'none' | 'low' | 'medium' | 'high',
//   dailyGrowthRate: 12.4,
//   accumulatedChars: 48200,
//   baselineChars: 8100,
//   sessionCount: 47,
//   onset: '2026-11-28T00:00:00Z',
//   summary: 'Query volume 5.9× baseline over 7 days'
// }`}</Code>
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
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 16 }}>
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
          api-key: \${{ secrets.CROSSAGENT_API_KEY }}
          threshold: 70
          fail-on: likely_injection`}</Code>
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7, marginTop: 8 }}>
              Available on the <a href="https://github.com/marketplace/actions/crossagent-security-scan" style={{ color: 'var(--text)' }}>GitHub Marketplace</a> under Security.
            </p>
          </Section>

          <Section id="comparison" title="ENGRAM vs alternatives">
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 20 }}>
              Every memory system can store and search. The table below shows what only ENGRAM provides.
            </p>
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '10px 16px', gap: 8 }}>
                {['Capability', 'ENGRAM', 'supermemory', 'MemGPT', 'LangChain'].map(h => (
                  <span key={h} style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--dim)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{h}</span>
                ))}
              </div>
              {[
                { cap: 'Memory store + search', engram: '✓', super: '✓', memgpt: '✓', lc: '✓' },
                { cap: 'Prompt injection scanner', engram: '✓', super: '✗', memgpt: '✗', lc: '✗' },
                { cap: 'Tool definition scanning', engram: '✓', super: '✗', memgpt: '✗', lc: '✗' },
                { cap: 'Cross-session drift detection', engram: '✓', super: '✗', memgpt: '✗', lc: '✗' },
                { cap: 'Formal proof (Lean 4)', engram: '✓', super: '✗', memgpt: '✗', lc: '✗' },
                { cap: 'PQC receipt chain', engram: '✓', super: '✗', memgpt: '✗', lc: '✗' },
                { cap: 'Self-hostable', engram: '✓', super: '✓', memgpt: '✗', lc: 'partial' },
                { cap: 'Public attack benchmark', engram: '✓', super: '✗', memgpt: '✗', lc: '✗' },
                { cap: 'npm + PyPI SDK', engram: '✓', super: '✓', memgpt: '✗', lc: '✓' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', borderBottom: i < 8 ? '1px solid var(--border)' : 'none', padding: '10px 16px', background: i % 2 === 0 ? 'var(--surface)' : 'transparent', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: 'var(--muted)' }}>{row.cap}</span>
                  {[row.engram, row.super, row.memgpt, row.lc].map((v, j) => (
                    <span key={j} style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: v === '✓' ? '#22c55e' : v === '✗' ? '#ef4444' : 'var(--muted)' }}>{v}</span>
                  ))}
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13, color: 'var(--dim)', marginTop: 12 }}>
              Benchmark source: <a href="https://github.com/TanmaySangam18/crossagent-backend/blob/main/AgentDriftBench.json" style={{ color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>AgentDriftBench.json</a> — 30 attack scenarios, ground truth verdicts. ENGRAM detects all 30. Others detect 15 (user input injection only).
            </p>
          </Section>

          <Section id="mcp" title="MCP Server">
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 16 }}>
              Connect any MCP-compatible AI agent directly to Crossagent memory. 7 tools: <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>remember</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>recall</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>get_context</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>get_profile</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>list_memories</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>pattern_signal</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>foundry_session</code>.
            </p>
            <Code>{`npx @tanmaysangam018/crossagent init`}</Code>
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
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden', marginBottom: 20 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '10px 20px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--dim)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Operation</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--dim)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Free</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Pro</span>
              </div>
              {[
                { op: 'POST /memory/store', note: 'LLM extraction + embedding', free: '500 / mo', pro: 'Unlimited' },
                { op: 'GET /memory/search', note: 'Embedding + pgvector query', free: '500 / mo', pro: 'Unlimited' },
                { op: 'POST /memory/ask', note: 'Embedding + LLM synthesis', free: '50 / mo', pro: 'Unlimited' },
                { op: 'GET /memory/list', note: 'DB read only', free: 'Unlimited', pro: 'Unlimited' },
                { op: 'GET /memory/profile', note: 'DB read only', free: 'Unlimited', pro: 'Unlimited' },
                { op: 'DELETE /memory/delete/:id', note: 'DB write', free: 'Unlimited', pro: 'Unlimited' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', borderBottom: i < 5 ? '1px solid var(--border)' : 'none', padding: '12px 20px', background: i % 2 === 0 ? 'var(--surface)' : 'transparent', alignItems: 'center' }}>
                  <div>
                    <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)', display: 'block' }}>{row.op}</code>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--dim)' }}>{row.note}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: row.free === 'Unlimited' ? '#22c55e' : 'var(--muted)' }}>{row.free}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#22c55e' }}>{row.pro}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section id="errors" title="Errors">
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
              {[
                { code: '401', msg: 'Invalid or missing API key', fix: 'Check your Authorization header. Key must start with ca_live_' },
                { code: '400', msg: 'user_id is required / message is required', fix: 'Both fields are required in the request body' },
                { code: '400', msg: 'Invalid JSON body', fix: 'Ensure Content-Type: application/json and valid JSON' },
                { code: '500', msg: 'Error from model provider', fix: 'Temporary — retry with exponential backoff' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '64px 1fr 2fr', gap: 0, borderBottom: i < 3 ? '1px solid var(--border)' : 'none', padding: '12px 20px', background: i % 2 === 0 ? 'var(--surface)' : 'transparent', alignItems: 'center' }}>
                  <Badge label={row.code} color={row.code === '401' ? '#a855f7' : row.code === '500' ? '#ef4444' : '#f59e0b'} />
                  <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)' }}>{row.msg}</code>
                  <span style={{ fontSize: 13, color: 'var(--muted)' }}>{row.fix}</span>
                </div>
              ))}
            </div>
          </Section>

          <div className="card" style={{ textAlign: 'center', marginTop: 16 }}>
            <h3 style={{ fontSize: 20, fontWeight: 500, marginBottom: 12, letterSpacing: '-0.02em' }}>Ready to build?</h3>
            <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 20 }}>Get your API key in 5 seconds. No credit card required.</p>
            <Code>{`curl -X POST ${API_BASE}/v1/keys \\
  -H "Content-Type: application/json" \\
  -d '{"email": "you@yourapp.com"}'`}</Code>
          </div>

        </main>
      </div>
    </MarketingLayout>
  )
}
