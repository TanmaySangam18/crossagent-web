'use client'
import { useUser, UserButton } from '@clerk/nextjs'
import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Memory {
  id: string
  content: string
  mem_type: 'fact' | 'preference' | 'episode'
  src_agent: string
  tgt_agent: string
  strength: number
  created_at: string
  expires_at: string | null
}

const AGENT_COLORS: Record<string, string> = {
  claude: '#da7756', chatgpt: '#10a37f', gemini: '#4285f4',
  perplexity: '#20808d', grok: '#1d9bf0', mistral: '#ff7000',
  copilot: '#0078d4', groq: '#f55036',
}

const TYPE_LABEL: Record<string, string> = {
  fact: 'Fact', preference: 'Preference', episode: 'Episode',
}
const TYPE_COLOR: Record<string, { bg: string; text: string }> = {
  fact:       { bg: '#f0f4ff', text: '#3b5bdb' },
  preference: { bg: '#fff0f6', text: '#c2255c' },
  episode:    { bg: '#f0fff4', text: '#2f9e44' },
}

function timeAgo(ts?: string) {
  if (!ts) return ''
  const diff = Date.now() - new Date(ts).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

type Tab = 'all' | 'fact' | 'preference' | 'episode'

export default function Memories() {
  const { user } = useUser()
  const [memories, setMemories] = useState<Memory[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState<Tab>('all')
  const [deleting, setDeleting] = useState<string | null>(null)

  const backend = process.env.NEXT_PUBLIC_BACKEND_URL

  useEffect(() => {
    if (!user?.id) return
    fetch(`${backend}/memory/list?userId=${user.id}`)
      .then(r => r.json())
      .then(d => setMemories(d.memories || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user?.id, backend])

  async function deleteMemory(id: string) {
    if (!user?.id) return
    setDeleting(id)
    try {
      await fetch(`${backend}/memory/delete/${id}?userId=${user.id}`, { method: 'DELETE' })
      setMemories(prev => prev.filter(m => m.id !== id))
    } catch {
      // non-fatal
    } finally {
      setDeleting(null)
    }
  }

  const visible = memories.filter(m => {
    const matchTab = tab === 'all' || m.mem_type === tab
    const matchSearch = !search || m.content.toLowerCase().includes(search.toLowerCase()) ||
      m.src_agent.toLowerCase().includes(search.toLowerCase()) ||
      m.tgt_agent.toLowerCase().includes(search.toLowerCase())
    return matchTab && matchSearch
  })

  const counts = {
    all: memories.length,
    fact: memories.filter(m => m.mem_type === 'fact').length,
    preference: memories.filter(m => m.mem_type === 'preference').length,
    episode: memories.filter(m => m.mem_type === 'episode').length,
  }

  const uniqueAgents = [...new Set(memories.map(m => m.tgt_agent).filter(Boolean))]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--white)' }}>
      <nav className="dash-nav">
        <div className="dash-nav-inner">
          <Link href="/" className="dash-logo">crossagent.si</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <Link href="/dashboard" style={{ fontSize: 14, color: 'var(--gray-600)' }}>Dashboard</Link>
            <Link href="/memories" style={{ fontSize: 14, fontWeight: 600, color: 'var(--black)' }}>Memories</Link>
            <UserButton />
          </div>
        </div>
      </nav>

      <div className="dash-body">
        <div className="dash-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <p className="dash-eyebrow" style={{ margin: 0 }}>Memory layer</p>
            <span style={{
              fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              background: 'var(--black)', color: 'var(--white)',
              padding: '2px 8px', borderRadius: 4,
            }}>Engram</span>
          </div>
          <h1 className="dash-title">Your memories</h1>
          <p style={{ fontSize: 14, color: 'var(--gray-600)', marginTop: 8 }}>
            Every cross-agent interaction, extracted and stored.
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 28 }}>
          {[
            { label: 'Total', value: memories.length },
            { label: 'Agents', value: uniqueAgents.length },
            { label: 'This month', value: memories.filter(m => {
              const d = new Date(m.created_at)
              const now = new Date()
              return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
            }).length },
          ].map(s => (
            <div key={s.label} style={{ border: '1px solid var(--gray-200)', borderRadius: 12, padding: '20px 24px' }}>
              <p style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 4 }}>{s.value}</p>
              <p style={{ fontSize: 12, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search memories..."
          style={{
            width: '100%', border: '1px solid var(--gray-200)', borderRadius: 8,
            padding: '10px 14px', fontSize: 14, outline: 'none',
            background: 'var(--white)', marginBottom: 16, boxSizing: 'border-box',
          }}
        />

        {/* Type tabs */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 24 }}>
          {(['all', 'fact', 'preference', 'episode'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '5px 14px', borderRadius: 20, fontSize: 12, cursor: 'pointer',
                fontFamily: 'var(--font-mono)', fontWeight: tab === t ? 700 : 400,
                background: tab === t ? 'var(--black)' : 'var(--white)',
                color: tab === t ? 'var(--white)' : 'var(--gray-500)',
                border: tab === t ? '1px solid var(--black)' : '1px solid var(--gray-200)',
                transition: 'all 0.15s',
              }}
            >
              {t === 'all' ? 'All' : TYPE_LABEL[t]} <span style={{ opacity: 0.55 }}>({counts[t]})</span>
            </button>
          ))}
        </div>

        {/* Memory list */}
        {loading ? (
          <p style={{ textAlign: 'center', padding: 48, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
            loading memories...
          </p>
        ) : visible.length === 0 ? (
          <div style={{ border: '1px dashed var(--gray-200)', borderRadius: 12, padding: 48, textAlign: 'center' }}>
            <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>
              {memories.length === 0 ? 'No memories yet' : 'No matches'}
            </p>
            <p style={{ fontSize: 14, color: 'var(--gray-400)' }}>
              {memories.length === 0
                ? 'Tag @claude or @gemini in any AI chat to create your first memory.'
                : 'Try a different search or filter.'}
            </p>
          </div>
        ) : (
          <div style={{ border: '1px solid var(--gray-200)', borderRadius: 12, overflow: 'hidden' }}>
            {visible.map((m, i) => {
              const agentColor = AGENT_COLORS[m.tgt_agent?.toLowerCase()] || '#888'
              const typeStyle = TYPE_COLOR[m.mem_type] || TYPE_COLOR.fact
              return (
                <div
                  key={m.id}
                  style={{
                    padding: '18px 20px',
                    borderBottom: i < visible.length - 1 ? '1px solid var(--gray-200)' : 'none',
                    display: 'flex', gap: 16, alignItems: 'flex-start',
                  }}
                >
                  {/* Agent dot */}
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: agentColor, flexShrink: 0, marginTop: 7,
                  }} />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    {/* Meta row */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                      <span style={{
                        fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700,
                        textTransform: 'uppercase', letterSpacing: '0.08em',
                        background: typeStyle.bg, color: typeStyle.text,
                        padding: '2px 7px', borderRadius: 4,
                      }}>{TYPE_LABEL[m.mem_type]}</span>

                      {m.tgt_agent && (
                        <span style={{ fontSize: 12, color: 'var(--gray-500)', fontFamily: 'var(--font-mono)' }}>
                          @{m.tgt_agent}
                        </span>
                      )}
                      {m.src_agent && m.tgt_agent && (
                        <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>
                          from {m.src_agent}
                        </span>
                      )}
                      <span style={{ fontSize: 12, color: 'var(--gray-400)', marginLeft: 'auto' }}>
                        {timeAgo(m.created_at)}
                      </span>
                    </div>

                    {/* Content */}
                    <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--gray-900)', margin: 0 }}>
                      {m.content}
                    </p>
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={() => deleteMemory(m.id)}
                    disabled={deleting === m.id}
                    title="Forget this memory"
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'var(--gray-300)', fontSize: 16, padding: '2px 4px',
                      flexShrink: 0, lineHeight: 1, borderRadius: 4,
                      transition: 'color 0.15s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#ef4444')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-300)')}
                  >
                    {deleting === m.id ? '…' : '×'}
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
