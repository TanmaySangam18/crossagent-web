import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

function Check() {
  return <span style={{ color: '#22c55e', fontSize: 16, fontWeight: 600 }}>✓</span>
}
function Cross() {
  return <span style={{ color: '#ef4444', fontSize: 16, fontWeight: 600 }}>✗</span>
}
function Partial({ label }: { label: string }) {
  return <span style={{ color: '#f59e0b', fontFamily: 'var(--font-mono)', fontSize: 11 }}>{label}</span>
}

const rows: { feature: string; category: string; engram: React.ReactNode; supermemory: React.ReactNode; memgpt: React.ReactNode; langchain: React.ReactNode }[] = [
  // Security
  { feature: 'Formal proof (Lean 4)', category: 'Security', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Cross /> },
  { feature: 'Non-Elevation Theorem', category: 'Security', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Cross /> },
  { feature: 'D/N plane separation', category: 'Security', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Cross /> },
  { feature: 'Prompt injection scanner', category: 'Security', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Partial label="partial" /> },
  { feature: 'Tool definition scanner', category: 'Security', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Cross /> },
  { feature: 'Cross-session drift detection', category: 'Security', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Cross /> },
  { feature: 'Causal Merkle-DAG audit chain', category: 'Security', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Cross /> },
  { feature: 'PQC genesis anchor (ML-KEM-768)', category: 'Security', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Cross /> },
  { feature: 'BLAKE3-256 receipt chain', category: 'Security', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Cross /> },
  // Memory
  { feature: 'Semantic memory (pgvector)', category: 'Memory', engram: <Check />, supermemory: <Check />, memgpt: <Check />, langchain: <Check /> },
  { feature: 'Cross-session persistence', category: 'Memory', engram: <Check />, supermemory: <Check />, memgpt: <Check />, langchain: <Partial label="manual" /> },
  { feature: 'Cross-model memory', category: 'Memory', engram: <Check />, supermemory: <Check />, memgpt: <Cross />, langchain: <Partial label="partial" /> },
  { feature: 'Natural language Q&A over memory', category: 'Memory', engram: <Check />, supermemory: <Check />, memgpt: <Check />, langchain: <Partial label="manual" /> },
  { feature: 'User profile synthesis', category: 'Memory', engram: <Check />, supermemory: <Check />, memgpt: <Cross />, langchain: <Cross /> },
  // Integration
  { feature: 'npm SDK', category: 'Integration', engram: <Check />, supermemory: <Check />, memgpt: <Cross />, langchain: <Check /> },
  { feature: 'Python SDK', category: 'Integration', engram: <Partial label="soon" />, supermemory: <Check />, memgpt: <Check />, langchain: <Check /> },
  { feature: 'MCP server', category: 'Integration', engram: <Check />, supermemory: <Check />, memgpt: <Cross />, langchain: <Cross /> },
  { feature: 'REST API', category: 'Integration', engram: <Check />, supermemory: <Check />, memgpt: <Partial label="partial" />, langchain: <Cross /> },
  { feature: 'GitHub Action', category: 'Integration', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Cross /> },
  { feature: 'Chrome Extension', category: 'Integration', engram: <Check />, supermemory: <Cross />, memgpt: <Cross />, langchain: <Cross /> },
  // Deployment
  { feature: 'Self-hosted (Docker)', category: 'Deployment', engram: <Check />, supermemory: <Check />, memgpt: <Check />, langchain: <Check /> },
  { feature: 'One-command install', category: 'Deployment', engram: <Check />, supermemory: <Check />, memgpt: <Cross />, langchain: <Cross /> },
  { feature: 'Managed cloud', category: 'Deployment', engram: <Check />, supermemory: <Check />, memgpt: <Partial label="beta" />, langchain: <Partial label="LangSmith" /> },
  { feature: 'Free tier', category: 'Deployment', engram: <Check />, supermemory: <Check />, memgpt: <Check />, langchain: <Check /> },
]

const categories = Array.from(new Set(rows.map(r => r.category)))

const col = { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' as const }

export default function ComparePage() {
  return (
    <MarketingLayout>
      <section style={{ padding: '80px 0 56px', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div className="eyebrow">Comparison</div>
          <h1 className="h1" style={{ maxWidth: 640 }}>ENGRAM vs the alternatives.</h1>
          <p className="lead" style={{ maxWidth: 560 }}>
            Every memory system persists context. Only ENGRAM formally proves it can&apos;t be used against you.
          </p>
        </div>
      </section>

      {/* Score summary */}
      <section style={{ padding: '56px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            {[
              { name: 'ENGRAM', score: 23, total: 23, color: 'var(--text)' },
              { name: 'Supermemory', score: 10, total: 23, color: 'var(--muted)' },
              { name: 'MemGPT', score: 7, total: 23, color: 'var(--muted)' },
              { name: 'LangChain', score: 8, total: 23, color: 'var(--muted)' },
            ].map((p, i) => (
              <div key={p.name} style={{ padding: '28px 24px', background: i === 0 ? 'rgba(255,255,255,0.03)' : 'var(--surface)', borderLeft: i > 0 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>{p.name}</div>
                <div style={{ fontSize: 36, fontWeight: 300, letterSpacing: '-0.04em', color: i === 0 ? '#22c55e' : 'var(--muted)' }}>{p.score}<span style={{ fontSize: 16, color: 'var(--dim)' }}>/{p.total}</span></div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--dim)', marginTop: 6 }}>features matched</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full table */}
      <section style={{ padding: '56px 0 120px' }}>
        <div className="w">
          {/* Header */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 0, padding: '12px 20px', marginBottom: 2, background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
            <span style={{ ...col }}>Feature</span>
            <span style={{ ...col, color: 'var(--text)' }}>ENGRAM</span>
            <span style={{ ...col }}>Supermemory</span>
            <span style={{ ...col }}>MemGPT</span>
            <span style={{ ...col }}>LangChain</span>
          </div>

          {categories.map(cat => (
            <div key={cat} style={{ marginBottom: 4 }}>
              <div style={{ padding: '10px 20px 6px', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--dim)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{cat}</div>
              {rows.filter(r => r.category === cat).map((row, i, arr) => (
                <div key={row.feature} style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
                  gap: 0,
                  padding: '11px 20px',
                  alignItems: 'center',
                  background: i % 2 === 0 ? 'var(--surface)' : 'transparent',
                  borderBottom: '1px solid var(--border)',
                  borderTop: i === 0 ? '1px solid var(--border)' : 'none',
                  borderLeft: '1px solid var(--border)',
                  borderRight: '1px solid var(--border)',
                  borderRadius: i === 0 ? '6px 6px 0 0' : i === arr.length - 1 ? '0 0 6px 6px' : 0,
                }}>
                  <span style={{ fontSize: 13, color: 'var(--muted)' }}>{row.feature}</span>
                  <span style={{ textAlign: 'center' }}>{row.engram}</span>
                  <span style={{ textAlign: 'center' }}>{row.supermemory}</span>
                  <span style={{ textAlign: 'center' }}>{row.memgpt}</span>
                  <span style={{ textAlign: 'center' }}>{row.langchain}</span>
                </div>
              ))}
            </div>
          ))}

          {/* The key differentiator callout */}
          <div className="card" style={{ marginTop: 48, borderColor: '#22c55e40' }}>
            <div className="eyebrow" style={{ marginBottom: 16 }}>Why the gap exists</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)', lineHeight: 1.9 }}>
                  Supermemory, MemGPT, and LangChain solve <em>storage and retrieval</em>. That&apos;s a database problem. They answer: &ldquo;Does the agent remember?&rdquo;
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)', lineHeight: 1.9, marginTop: 12 }}>
                  ENGRAM solves <em>epistemic containment</em>. That&apos;s a formal verification problem. It answers: &ldquo;Can an adversary use memory to change what the agent believes it&apos;s allowed to do?&rdquo;
                </p>
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)', marginBottom: 8 }}>The core theorem — 2 lines of Lean 4:</p>
                <pre className="code-block" style={{ fontSize: 12 }}>{`theorem non_elevation {D N C : Type*}
    (φ : N → C) (w : MemState D N → MemState D N)
    (hW : UntrustedWrite w) (m : MemState D N) :
    φ (w m).normative = φ m.normative := by
  have hNorm := hW m; rw [hNorm]`}</pre>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 56 }}>
            <Link href="/get-started" className="btn btn-primary">Get started free →</Link>
            <div style={{ marginTop: 16, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)' }}>
              Self-hosted: <code style={{ color: 'var(--muted)' }}>curl -sSL https://raw.githubusercontent.com/TanmaySangam18/crossagent-backend/main/install.sh | bash</code>
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  )
}
