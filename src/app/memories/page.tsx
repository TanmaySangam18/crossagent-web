'use client'
import { useUser } from '@clerk/nextjs'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { UserButton } from '@clerk/nextjs'

interface Memory {
  id: string
  memory: string
  created_at?: string
  metadata?: { sourceAgent?: string; targetAgent?: string; timestamp?: string }
}

export default function Memories() {
  const { user } = useUser()
  const [memories, setMemories] = useState<Memory[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (!user?.id) return
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/memory/list?userId=${user.id}`)
      .then(r => r.json())
      .then(d => { setMemories(d.memories || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [user?.id])

  const filtered = memories.filter(m =>
    m.memory?.toLowerCase().includes(search.toLowerCase())
  )

  function timeAgo(ts?: string) {
    if (!ts) return ''
    const d = new Date(ts)
    const diff = Date.now() - d.getTime()
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return 'just now'
    if (mins < 60) return `${mins}m ago`
    const hrs = Math.floor(mins / 60)
    if (hrs < 24) return `${hrs}h ago`
    return `${Math.floor(hrs / 24)}d ago`
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--white)' }}>
      <nav className="dash-nav">
        <div className="dash-nav-inner">
          <Link href="/" className="dash-logo">crossagent.si</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <Link href="/dashboard" className="nav-link" style={{ color: 'var(--gray-600)', fontSize: 14 }}>Dashboard</Link>
            <Link href="/memories" style={{ fontSize: 14, fontWeight: 600 }}>Memories</Link>
            <UserButton />
          </div>
        </div>
      </nav>

      <div className="dash-body">
        <div className="dash-header">
          <p className="dash-eyebrow">Memory layer</p>
          <h1 className="dash-title">Your memories</h1>
          <p style={{ fontSize: 14, color: 'var(--gray-600)', marginTop: 8 }}>
            Every cross-agent interaction, stored and searchable.
          </p>
        </div>

        {/* Search */}
        <div style={{ marginBottom: 24 }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search memories..."
            style={{
              width: '100%', border: '1px solid var(--gray-200)',
              borderRadius: 8, padding: '12px 16px', fontSize: 14,
              fontFamily: 'var(--font-mono)', outline: 'none',
              background: 'var(--white)',
            }}
          />
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 32 }}>
          {[
            { label: 'Total memories', value: memories.length },
            { label: 'Agents seen', value: [...new Set(memories.map(m => m.metadata?.targetAgent).filter(Boolean))].length },
            { label: 'Sources', value: [...new Set(memories.map(m => m.metadata?.sourceAgent).filter(Boolean))].length },
          ].map(s => (
            <div key={s.label} style={{
              border: '1px solid var(--gray-200)', borderRadius: 12,
              padding: '20px 24px',
            }}>
              <p style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 4 }}>{s.value}</p>
              <p style={{ fontSize: 12, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Memory feed */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 48, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
            loading memories...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{
            border: '1px dashed var(--gray-200)', borderRadius: 12,
            padding: 48, textAlign: 'center',
          }}>
            <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>No memories yet</p>
            <p style={{ fontSize: 14, color: 'var(--gray-400)' }}>
              Start a conversation in ChatGPT and tag @gemini or @claude to create your first memory.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid var(--gray-200)', borderRadius: 12, overflow: 'hidden' }}>
            {filtered.map((m, i) => (
              <div key={m.id || i} style={{
                padding: '20px 24px',
                borderBottom: i < filtered.length - 1 ? '1px solid var(--gray-200)' : 'none',
                display: 'flex', gap: 20, alignItems: 'flex-start',
              }}>
                <div style={{ flexShrink: 0, marginTop: 2 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: 'var(--gray-100)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontFamily: 'var(--font-mono)',
                    color: 'var(--gray-600)', fontWeight: 700,
                  }}>
                    {(m.metadata?.targetAgent || 'AI')[0].toUpperCase()}
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    {m.metadata?.targetAgent && (
                      <span style={{
                        fontSize: 10, fontFamily: 'var(--font-mono)', textTransform: 'uppercase',
                        letterSpacing: '0.1em', background: 'var(--gray-100)',
                        padding: '2px 8px', borderRadius: 4, color: 'var(--gray-600)',
                      }}>{m.metadata.targetAgent}</span>
                    )}
                    {m.metadata?.sourceAgent && (
                      <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>
                        called from {m.metadata.sourceAgent}
                      </span>
                    )}
                    <span style={{ fontSize: 12, color: 'var(--gray-400)', marginLeft: 'auto' }}>
                      {timeAgo(m.metadata?.timestamp || m.created_at)}
                    </span>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--gray-900)' }}>{m.memory}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
