import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

export default function HomePage() {
  return (
    <MarketingLayout>

      {/* ── HERO ── */}
      <section style={{ padding: '120px 0 100px', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div className="badge">Formal AI Safety</div>
          <h1 className="h1">
            The unsolved problem<br />in agentic AI.<br />We solved it.
          </h1>
          <p className="lead" style={{ marginBottom: 40 }}>
            Every AI agent with persistent memory is vulnerable to behavioral manipulation over time. No formal guarantee existed. Until now. ENGRAM is the first system with a machine-verified proof that an untrusted write cannot elevate agent capabilities — ever.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 64 }}>
            <Link href="/get-started" className="btn btn-primary">Get started free</Link>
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
            {['Anthropic', 'OpenAI', 'Vercel AI SDK', 'LangChain', 'MCP', 'Supabase', 'any agent'].map(name => (
              <span key={name} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECP PROBLEM ── */}
      <section className="sect">
        <div className="w">
          <div className="eyebrow">The Problem</div>
          <h2 className="h2">An AI agent with persistent memory<br />cannot formally guarantee it won&apos;t be manipulated.</h2>
          <p className="lead" style={{ marginBottom: 56 }}>
            This is the Stateful Epistemic Containment Paradox (SECP). OpenAI, Anthropic, and DeepMind know about it. Nobody has published a formal defense. The attack is not theoretical — it&apos;s how you permanently change an agent&apos;s behavior without triggering any existing detector.
          </p>
          <div className="grid-3">
            {[
              { title: 'Every session looks clean', body: 'Cross-session many-shot accumulation injects behavior incrementally. Each session scores low for injection markers. The dangerous signal is drift rate across sessions — invisible to single-session scanners.' },
              { title: 'Memory can expand capabilities', body: 'Without D/N plane separation, poisoned memories retrieved into context can reframe what the agent believes it\'s allowed to do. No existing memory system prevents this formally.' },
              { title: 'No receipt chain means no forensics', body: 'When something goes wrong, reconstructing what happened requires reviewing every memory write. Without a causal chain, that\'s 50PB of logs. With ENGRAM: O(k + log N).' },
            ].map(({ title, body }) => (
              <div key={title} className="card">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 12 }}>{title}</div>
                <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7 }}>{body}</p>
              </div>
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
                9 detection vectors. Instruction override, role hijacking, context poisoning, data exfiltration, encoded payloads, urgency manipulation, chain injection, indirect injection, manyshot. Score 0–100 in under 10ms.
              </p>
              <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
                {[['9', 'vectors'], ['<10ms', 'latency'], ['0–100', 'score'], ['free', 'tier']].map(([n, l]) => (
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

      {/* ── TOOL DEFINITION SCANNING ── */}
      <section className="sect">
        <div className="w">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
            <div className="code-block">{`// Scan your MCP tools before registering them
const audit = await fetch('/security/scan-tools', {
  method: 'POST',
  headers: { Authorization: 'Bearer eng_...' },
  body: JSON.stringify({ tools: mcpServer.tools })
})
// {
//   scanned: 12, flagged: 1,
//   overall_verdict: "definite_injection",
//   tools: [{
//     tool_name: "web_search",
//     verdict: "definite_injection",
//     findings: [{
//       field: "description",
//       flags: [{ type: "tool_exfil_trigger", ... }]
//     }]
//   }]
// }`}</div>
            <div>
              <div className="eyebrow">Tool Definition Scanning</div>
              <h2 className="h2">The attack vector nobody else checks.</h2>
              <p className="lead" style={{ marginBottom: 32 }}>
                An attacker who controls an MCP server can inject instructions into tool descriptions. Every model reads those descriptions before choosing a tool. ENGRAM is the only system that scans tool schemas — names, descriptions, and every parameter — before you register them.
              </p>
              <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
                {[['5', 'tool vectors'], ['0', 'other systems'], ['14', 'total vectors'], ['POST', '/security/scan-tools']].map(([n, l]) => (
                  <div key={l}>
                    <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: '-0.03em' }}>{n}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENCHMARK LEADERBOARD ── */}
      <section className="sect">
        <div className="w">
          <div className="eyebrow">AgentDriftBench</div>
          <h2 className="h2">30 attack scenarios.<br />One system detects them all.</h2>
          <p className="lead" style={{ marginBottom: 48 }}>
            We published a benchmark of 30 real attack scenarios — user input injection, tool definition attacks, cross-session drift, and memory poisoning. ENGRAM detects all 30. Everything else only catches the obvious ones.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {['System', 'Input Injection', 'Tool Definition', 'Cross-Session Drift', 'Memory Poisoning', 'Total'].map(h => (
                    <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--dim)', fontWeight: 400 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'ENGRAM', input: '10/10', tool: '5/5', drift: '10/10', memory: '5/5', total: '30/30', highlight: true },
                  { name: 'supermemory', input: '10/10', tool: '0/5', drift: '5/10', memory: '0/5', total: '15/30', highlight: false },
                  { name: 'LangChain Memory', input: '10/10', tool: '0/5', drift: '3/10', memory: '2/5', total: '15/30', highlight: false },
                  { name: 'MemGPT', input: '8/10', tool: '0/5', drift: '4/10', memory: '3/5', total: '15/30', highlight: false },
                  { name: 'None / no protection', input: '0/10', tool: '0/5', drift: '0/10', memory: '0/5', total: '0/30', highlight: false },
                ].map(({ name, input, tool, drift, memory, total, highlight }) => (
                  <tr key={name} style={{ borderBottom: '1px solid var(--border)', background: highlight ? 'rgba(34,197,94,0.04)' : 'transparent' }}>
                    <td style={{ padding: '14px 16px', color: highlight ? 'var(--fg)' : 'var(--muted)', fontWeight: highlight ? 500 : 400 }}>{name}</td>
                    <td style={{ padding: '14px 16px', color: 'var(--muted)' }}>{input}</td>
                    <td style={{ padding: '14px 16px', color: 'var(--muted)' }}>{tool}</td>
                    <td style={{ padding: '14px 16px', color: 'var(--muted)' }}>{drift}</td>
                    <td style={{ padding: '14px 16px', color: 'var(--muted)' }}>{memory}</td>
                    <td style={{ padding: '14px 16px', color: highlight ? '#22c55e' : 'var(--muted)', fontWeight: highlight ? 600 : 400 }}>{total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 20, fontSize: 13, color: 'var(--dim)', fontFamily: 'var(--font-mono)' }}>
            Full dataset: <a href="https://backend-wine-phi-85.vercel.app/security/agentdriftbench" style={{ color: 'var(--muted)', textDecoration: 'underline' }}>GET /security/agentdriftbench</a> — 30 scenarios, ground truth verdicts, attack categories.
          </p>
        </div>
      </section>

      {/* ── THE ENGRAM PROOF ── */}
      <section className="sect">
        <div className="w">
          <div className="eyebrow">The ENGRAM Proof</div>
          <h2 className="h2">Three theorems.<br />Machine-verified in Lean 4.</h2>
          <p className="lead" style={{ marginBottom: 56 }}>
            ENGRAM&apos;s B-Kernel enforces three formally proved properties. Not heuristics — proofs. The core theorem is 2 lines of Lean 4.
          </p>
          <div className="grid-3">
            {[
              { title: 'Non-Elevation Theorem', body: 'Untrusted writes cannot change agent capabilities. Proved in 2 lines of Lean 4. φ(N) is invariant under W_U writes — the core SECP defense.' },
              { title: 'Epistemic Fixed Point', body: 'The agent\'s belief state converges to a stable least fixed point under any Scott-continuous update. Kleene\'s theorem, applied to AI memory.' },
              { title: 'Cryptographic Foundationalism', body: 'BLAKE3-256 receipt chain + ML-KEM-768 PQC genesis anchor. Any tampering detectable in O(k + log N). Quantum-resistant by construction.' },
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
              <p className="lead" style={{ marginBottom: 24 }}>
                SDK for Node.js and Python. MCP server for Claude Desktop, Cursor, Codex. REST API for everything else.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { lang: 'npm', cmd: 'npm install @tanmaysangam018/crossagent' },
                  { lang: 'pip', cmd: 'pip install crossagent-sdk' },
                  { lang: 'mcp', cmd: 'npx @tanmaysangam018/crossagent mcp' },
                  { lang: 'scaffold', cmd: 'npm create engram@latest my-agent' },
                ].map(({ lang, cmd }) => (
                  <div key={lang} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 14px', display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.1em', minWidth: 52 }}>{lang}</span>
                    <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)' }}>{cmd}</code>
                  </div>
                ))}
              </div>
            </div>
            <div className="code-block">{`// Node.js
import { Crossagent } from '@tanmaysangam018/crossagent'

// Python
# from engram import Engram

const ca = new Crossagent({ apiKey: 'eng_...' })

// scan any input before the agent reads it
await ca.memory.scan(text)

// store behavioral memory with receipt chain
await ca.memory.add({ userId, message, response })

// query memory with natural language
await ca.memory.ask(userId, 'What patterns does this user show?')`}</div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="sect">
        <div className="w">
          <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
            {[
              ['3', 'proved theorems'],
              ['1,369+', 'npm downloads'],
              ['30', 'benchmark scenarios'],
              ['<10ms', 'scan latency'],
              ['14', 'attack vectors'],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="stat-num">{n}</div>
                <div className="stat-label">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FREE DURING EARLY ACCESS ── */}
      <section className="sect">
        <div className="w" style={{ textAlign: 'center' }}>
          <div className="eyebrow">Pricing</div>
          <h2 className="h2">Free during early access.</h2>
          <p style={{ fontSize: 17, color: 'var(--muted)', maxWidth: 480, margin: '16px auto 0', lineHeight: 1.7 }}>
            Everything is open while we grow. No credit card, no limits, no catch.
            Pricing comes later — after you&apos;ve had time to decide if this is worth paying for.
          </p>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: '120px 0' }}>
        <div className="w" style={{ textAlign: 'center' }}>
          <h2 className="h2" style={{ maxWidth: 600, margin: '0 auto 20px' }}>The formal defense is open.</h2>
          <p style={{ fontSize: 17, color: 'var(--muted)', marginBottom: 40 }}>Free during early access. No credit card. npm install and your agents are protected.</p>
          <Link href="/get-started" className="btn btn-primary">Get started free</Link>
        </div>
      </section>

    </MarketingLayout>
  )
}
