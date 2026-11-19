'use client'
import { UserButton, useUser, useAuth } from '@clerk/nextjs'
import { useState, useEffect, useCallback, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

interface BillingStatus {
  plan: 'free' | 'pro' | 'team'
  usage: { store: number; search: number; ask: number }
  limits: { store: number; search: number; ask: number }
}

function useBilling(getToken: () => Promise<string | null>) {
  const [billing, setBilling] = useState<BillingStatus | null>(null)
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL
  useEffect(() => {
    getToken().then(token => {
      if (!token) return
      fetch(`${backend}/stripe/status`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(r => r.json())
        .then(d => { if (d.plan) setBilling(d) })
        .catch(() => {})
    })
  }, [getToken, backend])
  return billing
}

const AGENT_COLORS: Record<string, string> = {
  claude: '#da7756', chatgpt: '#10a37f', gemini: '#4285f4',
  groq: '#f55036', perplexity: '#20808d', grok: '#1d9bf0',
  mistral: '#ff7000', copilot: '#0078d4',
}

const TYPE_COLOR: Record<string, { bg: string; text: string }> = {
  fact:       { bg: '#f0f4ff', text: '#3b5bdb' },
  preference: { bg: '#fff0f6', text: '#c2255c' },
  episode:    { bg: '#f0fff4', text: '#2f9e44' },
}

interface EngramMemory {
  id: string
  content: string
  mem_type: string
  src_agent: string
  tgt_agent: string
  created_at: string
}

function useMemories(getToken: () => Promise<string | null>) {
  const [memories, setMemories] = useState<EngramMemory[]>([])
  const [loading, setLoading] = useState(true)
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL
  useEffect(() => {
    getToken().then(token => {
      if (!token) return
      fetch(`${backend}/memory/list`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(r => r.json())
        .then(d => setMemories(d.memories || []))
        .catch(() => {})
        .finally(() => setLoading(false))
    })
  }, [getToken, backend])
  return { memories, loading }
}

function AgentUsageChart({ memories, loading }: { memories: EngramMemory[]; loading: boolean }) {
  const counts: Record<string, number> = {}
  memories.forEach(m => {
    const a = (m.tgt_agent || '').toLowerCase()
    if (a) counts[a] = (counts[a] || 0) + 1
  })
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1])
  const max = entries[0]?.[1] || 1

  if (loading) return <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>Loading…</p>
  if (!entries.length) return <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>No memories yet — start chatting with agents.</p>

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {entries.map(([agent, count]) => (
        <div key={agent} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', minWidth: 80, color: 'var(--gray-600)', textTransform: 'capitalize' }}>{agent}</span>
          <div style={{ flex: 1, height: 8, background: 'var(--gray-100)', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: 4,
              background: AGENT_COLORS[agent] || '#888',
              width: `${(count / max) * 100}%`,
              transition: 'width 0.6s ease',
            }} />
          </div>
          <span style={{ fontSize: 12, color: 'var(--gray-500)', minWidth: 28, textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{count}</span>
        </div>
      ))}
    </div>
  )
}

function timeAgo(ts: string) {
  const diff = Date.now() - new Date(ts).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

function RecentMemories({ memories, loading, onSeed, seeding }: { memories: EngramMemory[]; loading: boolean; onSeed?: () => void; seeding?: boolean }) {
  const recent = memories.slice(0, 5)
  if (loading) return <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>Loading…</p>
  if (!recent.length) return (
    <div>
      <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 16, lineHeight: 1.6 }}>
        No memories yet — the extension builds them automatically as you chat with AI.<br />
        <span style={{ color: 'var(--gray-400)' }}>Want to see what it looks like first?</span>
      </p>
      <button
        onClick={onSeed}
        disabled={seeding}
        style={{
          padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600,
          cursor: seeding ? 'not-allowed' : 'pointer',
          background: seeding ? 'var(--gray-100)' : 'var(--black)',
          color: seeding ? 'var(--gray-400)' : 'var(--white)',
          border: '1px solid transparent', transition: 'all 0.15s',
        }}
      >
        {seeding ? 'Loading…' : 'Load 5 sample memories →'}
      </button>
    </div>
  )
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {recent.map((m, i) => {
        const color = AGENT_COLORS[m.tgt_agent?.toLowerCase()] || '#888'
        const tc = TYPE_COLOR[m.mem_type] || TYPE_COLOR.fact
        return (
          <div key={m.id} style={{
            display: 'flex', gap: 12, alignItems: 'flex-start',
            padding: '12px 0',
            borderBottom: i < recent.length - 1 ? '1px solid var(--gray-100)' : 'none',
          }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: color, flexShrink: 0, marginTop: 6 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                <span style={{
                  fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase', letterSpacing: '0.07em',
                  background: tc.bg, color: tc.text, padding: '1px 6px', borderRadius: 3,
                }}>{m.mem_type}</span>
                {m.tgt_agent && <span style={{ fontSize: 11, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)' }}>@{m.tgt_agent}</span>}
                <span style={{ fontSize: 11, color: 'var(--gray-400)', marginLeft: 'auto' }}>{timeAgo(m.created_at)}</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--gray-800)', lineHeight: 1.55, margin: 0,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {m.content}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function UpgradeBanner() {
  const searchParams = useSearchParams()
  const upgraded = searchParams.get('upgraded')
  if (!upgraded) return null
  return (
    <div style={{
      background: '#dcfce7', borderBottom: '1px solid #bbf7d0',
      padding: '12px 24px', textAlign: 'center',
      fontSize: 14, color: '#166534', fontWeight: 500,
    }}>
      You are now on the <strong style={{ textTransform: 'capitalize' }}>{upgraded}</strong> plan. Welcome aboard!
    </div>
  )
}

interface ApiKey {
  id: string
  name: string
  created_at: string
  last_used_at: string | null
}

export default function Dashboard() {
  const { user } = useUser()
  const { getToken } = useAuth()
  const stableGetToken = useCallback(getToken, [])
  const { memories, loading: memoriesLoading } = useMemories(stableGetToken)
  const billing = useBilling(stableGetToken)
  const [question, setQuestion] = useState('')
  const [digestEmail, setDigestEmail] = useState('')
  const [digestSaved, setDigestSaved] = useState(false)
  const [digestSaving, setDigestSaving] = useState(false)
  const [answer, setAnswer] = useState('')
  const [seeding, setSeeding] = useState(false)
  const [loading, setLoading] = useState(false)
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL

  // API keys state
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([])
  const [newKeyValue, setNewKeyValue] = useState<string | null>(null)
  const [keyCopied, setKeyCopied] = useState(false)
  const [generatingKey, setGeneratingKey] = useState(false)
  const [keyName, setKeyName] = useState('')

  useEffect(() => {
    getToken().then(token => {
      if (!token) return
      fetch(`${backend}/memory/api-keys`, { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.json())
        .then(d => setApiKeys(d.keys || []))
        .catch(() => {})
    })
  }, [getToken, backend])

  async function generateKey() {
    setGeneratingKey(true)
    try {
      const token = await getToken()
      const res = await fetch(`${backend}/memory/api-keys`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({ name: keyName.trim() || 'Default' }),
      })
      const data = await res.json()
      if (data.key) {
        setNewKeyValue(data.key)
        setKeyName('')
        const token2 = await getToken()
        fetch(`${backend}/memory/api-keys`, { headers: { Authorization: `Bearer ${token2}` } })
          .then(r => r.json()).then(d => setApiKeys(d.keys || []))
      }
    } finally {
      setGeneratingKey(false)
    }
  }

  async function deleteKey(id: string) {
    const token = await getToken()
    await fetch(`${backend}/memory/api-keys/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
    setApiKeys(prev => prev.filter(k => k.id !== id))
  }

  function copyKey(val: string) {
    navigator.clipboard.writeText(val).then(() => { setKeyCopied(true); setTimeout(() => setKeyCopied(false), 2000) })
  }

  async function saveDigestEmail() {
    if (!digestEmail.trim()) return
    setDigestSaving(true)
    try {
      const token = await getToken()
      await fetch(`${backend}/stripe/email`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({ email: digestEmail.trim() }),
      })
      setDigestSaved(true)
      setTimeout(() => setDigestSaved(false), 3000)
    } catch {}
    setDigestSaving(false)
  }

  async function askMemory() {
    if (!question.trim()) return
    setLoading(true)
    setAnswer('')
    try {
      const token = await getToken()
      const res = await fetch(`${backend}/memory/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({ question }),
      })
      const data = await res.json()
      setAnswer(data.response || 'No response.')
    } catch {
      setAnswer('Could not reach backend.')
    }
    setLoading(false)
  }

  async function seedDemo() {
    setSeeding(true)
    try {
      const token = await getToken()
      const res = await fetch(`${backend}/memory/seed-demo`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      const data = await res.json()
      if (data.seeded > 0) window.location.reload()
    } catch {}
    setSeeding(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--white)', display: 'flex', flexDirection: 'column' }}>
      {/* Upgrade success banner */}
      <Suspense>
        <UpgradeBanner />
      </Suspense>

      {/* Top nav */}
      <nav className="dash-nav">
        <div className="dash-nav-inner">
          <Link href="/" className="dash-logo"><span style={{ color: '#22c55e' }}>◈</span> engram</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            {[
              { href: '/dashboard', label: 'Dashboard' },
              { href: '/memories', label: 'Memories' },
              { href: '/patterns', label: 'Patterns' },
              { href: '/team', label: 'Team' },
              { href: '/security', label: 'Security' },
              { href: '/settings', label: 'Settings' },
            ].map(({ href, label }) => (
              <Link key={href} href={href} style={{ fontSize: 13, color: href === '/dashboard' ? '#fff' : 'var(--gray-600)', fontWeight: href === '/dashboard' ? 600 : 400, textDecoration: 'none' }}>{label}</Link>
            ))}
            <UserButton />
          </div>
        </div>
      </nav>

      <div style={{ display: 'flex', flex: 1, paddingTop: 56 }}>
        {/* Sidebar */}
        <aside style={{
          width: 220, flexShrink: 0, borderRight: '1px solid #1e1e1e',
          padding: '32px 16px', position: 'sticky', top: 56, height: 'calc(100vh - 56px)',
          background: '#0d0d0d',
        }}>
          <p style={{ fontSize: 11, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gray-400)', marginBottom: 12, paddingLeft: 12 }}>Navigation</p>
          {[
            { href: '/dashboard', label: 'Overview', active: true },
            { href: '/memories', label: 'Memories' },
            { href: '/patterns', label: 'Patterns' },
            { href: '/team', label: 'Team' },
            { href: '/security', label: 'Security' },
            { href: '/settings', label: 'Settings' },
            { href: '/pricing', label: 'Upgrade' },
          ].map(item => (
            <Link key={item.href} href={item.href} style={{
              display: 'block', padding: '8px 12px', borderRadius: 8, fontSize: 14,
              fontWeight: item.active ? 600 : 400,
              background: item.active ? '#1a1a1a' : 'transparent',
              color: item.active ? '#ffffff' : 'var(--gray-600)',
              border: item.active ? '1px solid #1e1e1e' : '1px solid transparent',
              marginBottom: 4, textDecoration: 'none',
            }}>{item.label}</Link>
          ))}

          <div style={{ position: 'absolute', bottom: 24, left: 16, right: 16 }}>
            <div style={{ padding: '12px', borderRadius: 8, background: 'var(--black)', color: 'var(--white)' }}>
              <p style={{ fontSize: 11, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.4, marginBottom: 4 }}>Plan</p>
              <p style={{ fontSize: 13, fontWeight: 600, marginBottom: billing?.plan === 'free' ? 10 : 0, textTransform: 'capitalize' }}>
                {billing ? billing.plan === 'free' ? 'Free tier' : `${billing.plan} ✓` : '…'}
              </p>
              {billing?.plan === 'free' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
                  {(['store', 'search', 'ask'] as const).map(op => {
                    const used = billing.usage[op]
                    const limit = billing.limits[op]
                    const pct = Math.min(100, Math.round((used / limit) * 100))
                    const danger = pct >= 80
                    return (
                      <div key={op}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                          <span style={{ fontSize: 10, opacity: 0.5, fontFamily: 'var(--font-mono)', textTransform: 'capitalize' }}>{op}</span>
                          <span style={{ fontSize: 10, opacity: 0.5, fontFamily: 'var(--font-mono)' }}>{used}/{limit}</span>
                        </div>
                        <div style={{ height: 3, background: 'rgba(255,255,255,0.15)', borderRadius: 2 }}>
                          <div style={{ height: '100%', borderRadius: 2, width: `${pct}%`, background: danger ? '#f87171' : 'rgba(255,255,255,0.6)', transition: 'width 0.4s' }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
              {billing?.plan === 'free' && (
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-mono)' }}>paid plans coming soon</span>
              )}
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main style={{ flex: 1, padding: '40px 48px', maxWidth: 760 }}>
          <div style={{ marginBottom: 40 }}>
            <p className="dash-eyebrow">Overview</p>
            <h1 className="dash-title">Hey, {user?.firstName || 'there'}.</h1>
            <p style={{ fontSize: 14, color: 'var(--gray-600)', marginTop: 8 }}>
              Your cross-agent protocol is running. Tag @gemini, @claude, or @chatgpt in any AI chat.
            </p>
          </div>

          {/* Memory card */}
          <div className="card">
            <div className="card-header">
              <span className="card-label">Ask your memory</span>
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 700, letterSpacing: '0.08em', background: 'var(--black)', color: 'var(--white)', padding: '2px 7px', borderRadius: 4 }}>Engram</span>
            </div>
            <div className="card-body">
              <p className="card-desc">
                Your AI remembers every cross-agent interaction. Ask it anything about what was said, when, and by which AI.
              </p>
              <div className="input-row">
                <input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && askMemory()}
                  placeholder="Did Gemini go anywhere today?"
                />
                <button onClick={askMemory} disabled={loading}>
                  {loading ? '...' : 'Ask →'}
                </button>
              </div>
              {answer && (
                <div className="answer-block">
                  <p className="answer-label">response</p>
                  <p className="answer-text">{answer}</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent memories */}
          <div className="card">
            <div className="card-header">
              <span className="card-label">Recent memories</span>
              <Link href="/memories" style={{ fontSize: 12, color: 'var(--gray-400)', textDecoration: 'none' }}>
                View all →
              </Link>
            </div>
            <div className="card-body">
              <RecentMemories memories={memories} loading={memoriesLoading} onSeed={seedDemo} seeding={seeding} />
            </div>
          </div>

          {/* Agent usage chart */}
          <div className="card">
            <div className="card-header">
              <span className="card-label">Agent usage</span>
              <span style={{ fontSize: 11, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)' }}>by memory count</span>
            </div>
            <div className="card-body">
              <p className="card-desc">Memories stored per agent, extracted from your cross-agent conversations.</p>
              <AgentUsageChart memories={memories} loading={memoriesLoading} />
            </div>
          </div>

          {/* Extension setup */}
          <div className="card">
            <div className="card-header">
              <span className="card-label">Chrome Extension</span>
              <span style={{
                background: '#dcfce7', color: '#166534',
                fontSize: 11, padding: '3px 8px', borderRadius: 4,
                fontFamily: 'var(--font-mono)', letterSpacing: '0.06em',
              }}>active</span>
            </div>
            <div className="card-body">
              <p className="card-desc">
                The extension authenticates using an Engram API key — not your user ID. Generate a key in the section below, then paste it into the extension popup.
              </p>
              <p className="hint-text">
                1. Generate an API key in <strong>Engram API Keys</strong> below (name it &quot;Extension&quot;).<br />
                2. Open the Crossagent extension popup (click the icon in your Chrome toolbar).<br />
                3. Paste the <strong>eng_…</strong> key into the API Key field and save.
              </p>
            </div>
          </div>

          {/* API Keys */}
          <div className="card">
            <div className="card-header">
              <span className="card-label">Engram API Keys</span>
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--gray-400)' }}>for Claude · Cursor · MCP</span>
            </div>
            <div className="card-body">
              <p className="card-desc">
                Generate a key to connect any MCP-compatible AI (Claude Desktop, Cursor, Windsurf) to your Engram memory. The key is shown once — save it.
              </p>

              {/* New key revealed */}
              {newKeyValue && (
                <div style={{ marginBottom: 16, padding: '12px 14px', borderRadius: 8, background: '#f0fff4', border: '1px solid #b2f2bb' }}>
                  <p style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#2f9e44', fontWeight: 700, marginBottom: 8, letterSpacing: '0.06em' }}>
                    ✓ KEY GENERATED — COPY IT NOW. It won't be shown again.
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <code style={{ flex: 1, fontSize: 12, fontFamily: 'var(--font-mono)', background: 'var(--white)', padding: '8px 10px', borderRadius: 6, border: '1px solid #b2f2bb', wordBreak: 'break-all', color: '#1a1a1a' }}>
                      {newKeyValue}
                    </code>
                    <button onClick={() => copyKey(newKeyValue)} style={{ padding: '8px 14px', borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: 'pointer', background: keyCopied ? '#2f9e44' : 'var(--black)', color: 'var(--white)', border: 'none', flexShrink: 0, transition: 'all 0.2s' }}>
                      {keyCopied ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <p style={{ fontSize: 11, color: '#2f9e44', marginTop: 8 }}>
                    Add to Claude Desktop: <code style={{ background: '#d1fae5', padding: '1px 5px', borderRadius: 3, fontSize: 11 }}>Authorization: Bearer {newKeyValue.slice(0, 12)}…</code>
                  </p>
                  <button onClick={() => setNewKeyValue(null)} style={{ marginTop: 10, fontSize: 11, color: '#6b7280', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                    I've saved it, dismiss
                  </button>
                </div>
              )}

              {/* Generate form */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <input
                  value={keyName}
                  onChange={e => setKeyName(e.target.value)}
                  placeholder="Key name (e.g. Claude Desktop)"
                  onKeyDown={e => { if (e.key === 'Enter') generateKey() }}
                  style={{ flex: 1, border: '1px solid var(--gray-200)', borderRadius: 8, padding: '8px 12px', fontSize: 13, outline: 'none', background: 'var(--white)' }}
                />
                <button onClick={generateKey} disabled={generatingKey} style={{ padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer', background: 'var(--black)', color: 'var(--white)', border: 'none', flexShrink: 0, opacity: generatingKey ? 0.6 : 1 }}>
                  {generatingKey ? 'Generating…' : '+ Generate key'}
                </button>
              </div>

              {/* Key list */}
              {apiKeys.length > 0 && (
                <div style={{ border: '1px solid var(--gray-200)', borderRadius: 8, overflow: 'hidden' }}>
                  {apiKeys.map((k, i) => (
                    <div key={k.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderBottom: i < apiKeys.length - 1 ? '1px solid var(--gray-200)' : 'none' }}>
                      <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: 13, fontWeight: 600, margin: 0 }}>{k.name}</p>
                        <p style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--gray-400)', margin: 0 }}>
                          Created {new Date(k.created_at).toLocaleDateString()} · {k.last_used_at ? `Last used ${new Date(k.last_used_at).toLocaleDateString()}` : 'Never used'}
                        </p>
                      </div>
                      <button onClick={() => deleteKey(k.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-300)', fontSize: 16, padding: '2px 4px', borderRadius: 4, lineHeight: 1, transition: 'color 0.15s' }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#ef4444')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-300)')}>×</button>
                    </div>
                  ))}
                </div>
              )}
              {apiKeys.length === 0 && !newKeyValue && (
                <p style={{ fontSize: 13, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)' }}>No keys yet. Generate one above.</p>
              )}

              {/* MCP config snippet */}
              <details style={{ marginTop: 16 }}>
                <summary style={{ fontSize: 12, color: 'var(--gray-500)', cursor: 'pointer', fontFamily: 'var(--font-mono)' }}>
                  How to add to Claude Desktop ↓
                </summary>
                <pre style={{ marginTop: 10, padding: '12px 14px', background: '#1a1a1a', color: '#a8ff78', borderRadius: 8, fontSize: 11, fontFamily: 'var(--font-mono)', overflow: 'auto', lineHeight: 1.6 }}>{`{
  "mcpServers": {
    "engram": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://backend-wine-phi-85.vercel.app/mcp"],
      "env": {
        "MCP_HEADER_AUTHORIZATION": "Bearer eng_YOUR_KEY_HERE"
      }
    }
  }
}`}</pre>
              </details>
            </div>
          </div>

          {/* Workflow patterns */}
          <div className="card">
            <div className="card-header">
              <span className="card-label">Workflow patterns</span>
              <span style={{ fontSize: 11, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)' }}>copy & paste</span>
            </div>
            <div className="card-body" style={{ paddingBottom: 8 }}>
              {[
                {
                  label: 'Research + synthesize',
                  cmd: '@all What are the best AI coding assistants in 2025?',
                  desc: 'Asks every agent simultaneously. Claude synthesizes the best answer.',
                },
                {
                  label: 'Peer review',
                  cmd: '@claude review what chatgpt just said and point out any gaps.',
                  desc: 'Claude reads the current conversation thread and critiques the last response.',
                },
                {
                  label: 'Chain delegation',
                  cmd: '@gemini find 3 recent studies on sleep. @claude summarize them.',
                  desc: 'Gemini researches, then the reply auto-chains to Claude for synthesis.',
                },
                {
                  label: 'Assign roles',
                  cmd: 'Open the panel → Roles tab → set Claude = Researcher, ChatGPT = Coder.',
                  desc: 'Every message to that agent gets prefixed with the role context automatically.',
                },
              ].map(s => (
                <div key={s.label} style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 5 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gray-400)', flexShrink: 0, paddingTop: 3, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</span>
                  </div>
                  <div style={{ background: 'var(--gray-50)', border: '1px solid var(--gray-200)', borderRadius: 8, padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gray-800)', marginBottom: 5 }}>
                    {s.cmd}
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--gray-500)', lineHeight: 1.5 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Weekly digest opt-in */}
          <div className="card">
            <div className="card-header">
              <span className="card-label">Weekly memory digest</span>
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--gray-400)' }}>every monday</span>
            </div>
            <div className="card-body">
              <p className="card-desc">
                Get a weekly email showing what your AI learned about you, grouped by topic — Work, Tech, Projects, and more. Built on Engram auto-categorization.
              </p>
              <div className="input-row">
                <input
                  value={digestEmail}
                  onChange={e => setDigestEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && saveDigestEmail()}
                  placeholder="your@email.com"
                  type="email"
                />
                <button onClick={saveDigestEmail} disabled={digestSaving || !digestEmail.trim()}>
                  {digestSaved ? 'Saved!' : digestSaving ? '...' : 'Subscribe'}
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
