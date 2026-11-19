'use client'
import { UserButton, useAuth } from '@clerk/nextjs'
import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'

const BG = '#0a0a0a'
const TEXT = '#ffffff'
const MUTED = '#888888'
const SUBTLE = '#aaaaaa'
const BORDER = '#1e1e1e'
const ACCENT = '#22c55e'
const MONO = '"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = 'system-ui,-apple-system,sans-serif'
const API = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://backend-wine-phi-85.vercel.app'

const AI_COLORS: Record<string, string> = {
  claude: '#da7756', chatgpt: '#10a37f', gemini: '#4285f4',
  perplexity: '#20808d', grok: '#1d9bf0', mistral: '#ff7000',
}

type Member = { id: string; user_id: string | null; email: string; role: string; status: string; memory_count: number; joined_at: string | null }
type Activity = { user_id: string; content: string; mem_type: string; src_agent: string | null; tgt_agent: string | null; created_at: string; category: string }
type TeamData = { team: { id: string; name: string; owner_id: string } | null; members: Member[]; pendingInvites: Member[] }

const NAV_LINKS = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/memories', label: 'Memories' },
  { href: '/patterns', label: 'Patterns' },
  { href: '/team', label: 'Team' },
  { href: '/security', label: 'Security' },
  { href: '/settings', label: 'Settings' },
]

export default function TeamPage() {
  const { getToken, userId } = useAuth()
  const [data, setData] = useState<TeamData>({ team: null, members: [], pendingInvites: [] })
  const [activity, setActivity] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteStatus, setInviteStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [inviteErr, setInviteErr] = useState('')
  const [teamName, setTeamName] = useState('')
  const [creating, setCreating] = useState(false)

  const load = useCallback(async () => {
    const token = await getToken()
    const h = { Authorization: `Bearer ${token}` }
    const [tRes, aRes] = await Promise.all([
      fetch(`${API}/team`, { headers: h }),
      fetch(`${API}/team/activity`, { headers: h }),
    ])
    if (tRes.ok) setData(await tRes.json())
    if (aRes.ok) { const d = await aRes.json(); setActivity(d.activity || []) }
    setLoading(false)
  }, [getToken])

  useEffect(() => { load() }, [load])

  async function sendInvite() {
    if (!inviteEmail.trim()) return
    setInviteStatus('sending'); setInviteErr('')
    try {
      const token = await getToken()
      const res = await fetch(`${API}/team/invite`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: inviteEmail.trim() }),
      })
      const d = await res.json()
      if (!res.ok) { setInviteErr(d.error || 'Failed'); setInviteStatus('error'); return }
      setInviteEmail(''); setInviteStatus('sent')
      setTimeout(() => setInviteStatus('idle'), 3000)
      load()
    } catch { setInviteErr('Network error'); setInviteStatus('error') }
  }

  async function createTeam() {
    if (!teamName.trim()) return
    setCreating(true)
    try {
      const token = await getToken()
      const res = await fetch(`${API}/team`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: teamName.trim() }),
      })
      if (res.ok) { setTeamName(''); load() }
    } finally { setCreating(false) }
  }

  const totalMem = data.members.reduce((s, m) => s + (m.memory_count || 0), 0)

  function timeAgo(iso: string) {
    const diff = Date.now() - new Date(iso).getTime()
    if (diff < 60000) return 'just now'
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    return `${Math.floor(diff / 86400000)}d ago`
  }

  return (
    <div style={{ minHeight: '100vh', background: BG, fontFamily: SANS, color: TEXT }}>
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 24px', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700, color: TEXT, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: ACCENT }}>◈</span> engram
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} style={{ fontSize: 13, color: href === '/team' ? TEXT : '#555', textDecoration: 'none', fontWeight: href === '/team' ? 600 : 400 }}>
                {label}
              </Link>
            ))}
          </div>
          <UserButton />
        </div>
      </nav>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '88px 24px 60px' }}>

        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 11, fontFamily: MONO, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: MUTED }}>Team Intelligence</span>
            {!loading && data.members.length > 0 && (
              <><span style={{ width: 6, height: 6, borderRadius: '50%', background: ACCENT, display: 'inline-block' }} />
              <span style={{ fontSize: 11, fontFamily: MONO, color: ACCENT }}>{data.members.length} member{data.members.length !== 1 ? 's' : ''}</span></>
            )}
          </div>
          <h1 style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em', margin: 0 }}>Shared memory graph</h1>
          <p style={{ fontSize: 14, color: MUTED, marginTop: 6 }}>Every AI interaction your team has — one searchable, permissioned intelligence layer.</p>
        </div>

        {loading ? (
          <div style={{ padding: 60, textAlign: 'center', color: MUTED, fontSize: 14 }}>Loading team data…</div>
        ) : !data.team ? (
          <div style={{ maxWidth: 480 }}>
            <div style={{ background: '#111', border: `1px solid ${BORDER}`, borderRadius: 12, padding: 32, marginBottom: 20 }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6, color: TEXT }}>Create your team</div>
              <div style={{ fontSize: 13, color: MUTED, marginBottom: 20 }}>Name your workspace and invite collaborators.</div>
              <input value={teamName} onChange={e => setTeamName(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') createTeam() }}
                placeholder="Team name…"
                style={{ width: '100%', border: `1px solid ${BORDER}`, borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', marginBottom: 12, boxSizing: 'border-box', background: '#0d0d0d', color: TEXT }} />
              <button onClick={createTeam} disabled={creating || !teamName.trim()}
                style={{ padding: '10px 20px', borderRadius: 8, background: ACCENT, color: '#000', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer', opacity: creating || !teamName.trim() ? 0.5 : 1 }}>
                {creating ? 'Creating…' : 'Create Team'}
              </button>
            </div>
            <div style={{ background: '#111', border: `1px solid ${BORDER}`, borderRadius: 12, padding: 32 }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6, color: TEXT }}>Invite someone directly</div>
              <div style={{ fontSize: 13, color: MUTED, marginBottom: 16 }}>We'll auto-create a team and send them an invite link.</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input value={inviteEmail} onChange={e => setInviteEmail(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') sendInvite() }}
                  placeholder="colleague@company.com"
                  style={{ flex: 1, border: `1px solid ${BORDER}`, borderRadius: 8, padding: '10px 14px', fontSize: 13, outline: 'none', background: '#0d0d0d', color: TEXT }} />
                <button onClick={sendInvite} disabled={inviteStatus === 'sending'}
                  style={{ padding: '10px 20px', borderRadius: 8, background: inviteStatus === 'sent' ? '#10b981' : ACCENT, color: '#000', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  {inviteStatus === 'sending' ? 'Sending…' : inviteStatus === 'sent' ? 'Sent!' : 'Send Invite'}
                </button>
              </div>
              {inviteStatus === 'error' && <div style={{ fontSize: 12, color: '#ef4444', marginTop: 8 }}>{inviteErr}</div>}
            </div>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 36 }}>
              {[
                { label: 'Team members', value: data.members.length, sub: data.pendingInvites.length > 0 ? `${data.pendingInvites.length} pending invite${data.pendingInvites.length > 1 ? 's' : ''}` : 'all active' },
                { label: 'Total memories', value: totalMem.toLocaleString(), sub: 'across all members' },
                { label: 'Team name', value: data.team.name, sub: 'your workspace' },
                { label: 'Live activity', value: activity.length.toString(), sub: 'recent events' },
              ].map(s => (
                <div key={s.label} style={{ border: `1px solid ${BORDER}`, borderRadius: 12, padding: '20px 24px', background: '#111' }}>
                  <p style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em', margin: 0, wordBreak: 'break-word', color: TEXT }}>{s.value}</p>
                  <p style={{ fontSize: 11, fontFamily: MONO, textTransform: 'uppercase', letterSpacing: '0.08em', color: MUTED, margin: '4px 0 2px' }}>{s.label}</p>
                  <p style={{ fontSize: 11, color: MUTED, margin: 0 }}>{s.sub}</p>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, marginBottom: 24 }}>
              {/* Members */}
              <div style={{ border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden', background: '#111' }}>
                <div style={{ padding: '20px 24px', borderBottom: `1px solid ${BORDER}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: TEXT }}>Members</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input value={inviteEmail} onChange={e => setInviteEmail(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') sendInvite() }}
                      placeholder="Invite by email…"
                      style={{ border: `1px solid ${BORDER}`, borderRadius: 7, padding: '6px 12px', fontSize: 12, outline: 'none', width: 200, background: '#0d0d0d', color: TEXT }} />
                    <button onClick={sendInvite} disabled={inviteStatus === 'sending'}
                      style={{ padding: '6px 14px', borderRadius: 7, fontSize: 12, fontWeight: 700, cursor: 'pointer', background: inviteStatus === 'sent' ? '#10b981' : ACCENT, color: '#000', border: 'none' }}>
                      {inviteStatus === 'sending' ? '…' : inviteStatus === 'sent' ? 'Sent!' : 'Invite'}
                    </button>
                  </div>
                </div>
                {inviteStatus === 'error' && <div style={{ padding: '8px 24px', fontSize: 12, color: '#ef4444', background: 'rgba(239,68,68,0.1)' }}>{inviteErr}</div>}

                {data.members.map((m, i) => (
                  <div key={m.id} style={{ padding: '16px 24px', borderBottom: i < data.members.length - 1 ? `1px solid ${BORDER}` : 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#222', border: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: TEXT, flexShrink: 0 }}>
                      {m.email ? m.email[0].toUpperCase() : '?'}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: TEXT, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {m.email || (m.user_id === userId ? 'You' : 'Team member')}
                        </span>
                        <span style={{ fontSize: 11, color: MUTED, fontFamily: MONO }}>{m.role}</span>
                      </div>
                      <span style={{ fontSize: 11, color: MUTED }}>{m.memory_count} memories · joined {m.joined_at ? timeAgo(m.joined_at) : 'recently'}</span>
                    </div>
                  </div>
                ))}

                {data.pendingInvites.length > 0 && (
                  <>
                    <div style={{ padding: '10px 24px', background: '#0d0d0d', borderTop: `1px solid ${BORDER}`, fontSize: 11, color: MUTED, fontFamily: MONO, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Pending Invites</div>
                    {data.pendingInvites.map(p => (
                      <div key={p.id} style={{ padding: '14px 24px', borderTop: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#222', border: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: MUTED }}>?</div>
                        <div>
                          <span style={{ fontSize: 13, color: SUBTLE }}>{p.email}</span>
                          <div style={{ fontSize: 11, color: '#f59e0b' }}>invite pending</div>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Right: AI usage */}
              <div>
                <div style={{ border: `1px solid ${BORDER}`, borderRadius: 12, padding: '16px 20px', background: '#111' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 16, color: TEXT }}>Team AI usage</div>
                  {(() => {
                    const counts: Record<string, number> = {}
                    for (const a of activity) {
                      const ai = a.tgt_agent || a.src_agent || 'unknown'
                      counts[ai] = (counts[ai] || 0) + 1
                    }
                    const max = Math.max(...Object.values(counts), 1)
                    return Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([ai, n]) => (
                      <div key={ai} style={{ marginBottom: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <span style={{ fontSize: 12, fontFamily: MONO, textTransform: 'capitalize', color: AI_COLORS[ai] || MUTED }}>{ai}</span>
                          <span style={{ fontSize: 12, fontFamily: MONO, color: MUTED }}>{n}</span>
                        </div>
                        <div style={{ height: 4, background: '#1e1e1e', borderRadius: 2 }}>
                          <div style={{ height: '100%', borderRadius: 2, background: AI_COLORS[ai] || MUTED, width: `${(n / max) * 100}%` }} />
                        </div>
                      </div>
                    ))
                  })()}
                  {activity.length === 0 && <div style={{ fontSize: 12, color: MUTED }}>No team activity yet.</div>}
                </div>
              </div>
            </div>

            {/* Activity feed */}
            <div style={{ border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden', background: '#111' }}>
              <div style={{ padding: '20px 24px', borderBottom: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: TEXT }}>Live activity</span>
                <span style={{ fontSize: 11, color: MUTED, fontFamily: MONO }}>real-time team memory events</span>
              </div>
              {activity.length === 0 ? (
                <div style={{ padding: 32, textAlign: 'center', color: MUTED, fontSize: 13 }}>
                  No team activity yet. Have team members use Engram to see events here.
                </div>
              ) : activity.map((a, i) => {
                const ai = a.tgt_agent || a.src_agent || 'unknown'
                return (
                  <div key={i} style={{ padding: '14px 24px', borderBottom: i < activity.length - 1 ? `1px solid ${BORDER}` : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: AI_COLORS[ai] || MUTED, flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: SUBTLE, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      <span style={{ fontWeight: 600, color: a.mem_type === 'fact' ? '#4ade80' : a.mem_type === 'preference' ? '#a78bfa' : '#f9a8d4' }}>
                        {a.mem_type}
                      </span>{' '}— {a.content}
                    </span>
                    <span style={{ fontSize: 11, color: MUTED, flexShrink: 0, fontFamily: MONO }}>{timeAgo(a.created_at)}</span>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
