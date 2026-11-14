'use client'
import { UserButton } from '@clerk/nextjs'
import { useState } from 'react'
import Link from 'next/link'

const AGENT_COLORS: Record<string, string> = {
  claude: '#da7756', chatgpt: '#10a37f', gemini: '#4285f4',
  perplexity: '#20808d', grok: '#1d9bf0', mistral: '#ff7000',
}

const MEMBERS = [
  { id: 1, name: 'Sarah Chen', role: 'Lead Analyst', avatar: 'SC', color: '#7c3aed', memories: 847, searches: 234, topAI: 'claude', lastActive: '2m ago', spaces: ['Intelligence', 'Field Ops'], status: 'online' },
  { id: 2, name: 'Marcus Webb', role: 'Operations', avatar: 'MW', color: '#0891b2', memories: 612, searches: 189, topAI: 'gemini', lastActive: '14m ago', spaces: ['Field Ops', 'Logistics'], status: 'online' },
  { id: 3, name: 'Priya Nair', role: 'Threat Intel', avatar: 'PN', color: '#059669', memories: 1203, searches: 567, topAI: 'chatgpt', lastActive: '1h ago', spaces: ['Intelligence', 'Counterintel'], status: 'away' },
  { id: 4, name: 'James Okafor', role: 'Director', avatar: 'JO', color: '#dc2626', memories: 391, searches: 98, topAI: 'claude', lastActive: '3h ago', spaces: ['Intelligence', 'Field Ops', 'Counterintel'], status: 'away' },
  { id: 5, name: 'Lena Kovac', role: 'Red Team', avatar: 'LK', color: '#d97706', memories: 988, searches: 445, topAI: 'mistral', lastActive: '5h ago', spaces: ['Counterintel'], status: 'offline' },
  { id: 6, name: 'Tyler Brooks', role: 'Engineer', avatar: 'TB', color: '#7c3aed', memories: 523, searches: 201, topAI: 'chatgpt', lastActive: '1d ago', spaces: ['Logistics'], status: 'offline' },
]

const SHARED_SPACES = [
  { name: 'Intelligence', color: '#7c3aed', members: 4, memories: 2847, lastUpdated: '4m ago', classification: 'SENSITIVE' },
  { name: 'Field Ops', color: '#0891b2', members: 3, memories: 1203, lastUpdated: '12m ago', classification: 'CONFIDENTIAL' },
  { name: 'Counterintel', color: '#dc2626', members: 3, memories: 892, lastUpdated: '2h ago', classification: 'RESTRICTED' },
  { name: 'Logistics', color: '#059669', members: 2, memories: 445, lastUpdated: '1d ago', classification: 'UNCLASSIFIED' },
]

const ACTIVITY = [
  { member: 'Sarah Chen', action: 'recalled', memory: 'tactical approach for urban surveillance', ai: 'claude', time: '2m ago' },
  { member: 'Marcus Webb', action: 'stored', memory: 'route clearance protocol updated for northern sector', ai: 'gemini', time: '14m ago' },
  { member: 'Priya Nair', action: 'searched', memory: 'historical patterns of network infiltration', ai: 'chatgpt', time: '1h ago' },
  { member: 'Sarah Chen', action: 'stored', memory: 'contact established with asset in region 4', ai: 'claude', time: '1h ago' },
  { member: 'James Okafor', action: 'recalled', memory: 'budget allocation Q4 mission parameters', ai: 'claude', time: '3h ago' },
  { member: 'Lena Kovac', action: 'stored', memory: 'vulnerability identified in target comms infrastructure', ai: 'mistral', time: '5h ago' },
  { member: 'Tyler Brooks', action: 'stored', memory: 'deployment config for secure relay nodes', ai: 'chatgpt', time: '1d ago' },
]

const CLASS_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  SENSITIVE:     { bg: '#fff7ed', text: '#c2410c', border: '#fed7aa' },
  CONFIDENTIAL:  { bg: '#fef2f2', text: '#991b1b', border: '#fecaca' },
  RESTRICTED:    { bg: '#fdf4ff', text: '#7e22ce', border: '#e9d5ff' },
  UNCLASSIFIED:  { bg: '#f0fdf4', text: '#166534', border: '#bbf7d0' },
}

export default function TeamPage() {
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteSent, setInviteSent] = useState(false)
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null)

  const totalMemories = MEMBERS.reduce((s, m) => s + m.memories, 0)
  const totalSearches = MEMBERS.reduce((s, m) => s + m.searches, 0)
  const onlineCount = MEMBERS.filter(m => m.status === 'online').length

  function sendInvite() {
    if (!inviteEmail.trim()) return
    setInviteSent(true)
    setInviteEmail('')
    setTimeout(() => setInviteSent(false), 3000)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--white)' }}>
      <nav className="dash-nav">
        <div className="dash-nav-inner">
          <Link href="/" className="dash-logo">crossagent.si</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <Link href="/dashboard" style={{ fontSize: 14, color: 'var(--gray-600)' }}>Dashboard</Link>
            <Link href="/memories" style={{ fontSize: 14, color: 'var(--gray-600)' }}>Memories</Link>
            <Link href="/patterns" style={{ fontSize: 14, color: 'var(--gray-600)' }}>Patterns</Link>
            <Link href="/team" style={{ fontSize: 14, fontWeight: 700, color: 'var(--black)' }}>Team</Link>
            <Link href="/security" style={{ fontSize: 14, color: 'var(--gray-600)' }}>Security</Link>
            <UserButton />
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>

        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gray-400)' }}>Team Intelligence</span>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 6px #10b981' }} />
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#10b981' }}>{onlineCount} online</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em', margin: 0 }}>Shared memory graph</h1>
          <p style={{ fontSize: 14, color: 'var(--gray-600)', marginTop: 8 }}>Every AI interaction your team has — one searchable, permissioned intelligence layer.</p>
        </div>

        {/* Top stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 40 }}>
          {[
            { label: 'Team members', value: MEMBERS.length, sub: `${onlineCount} online now` },
            { label: 'Total memories', value: totalMemories.toLocaleString(), sub: 'across all members' },
            { label: 'AI interactions', value: totalSearches.toLocaleString(), sub: 'this month' },
            { label: 'Shared spaces', value: SHARED_SPACES.length, sub: 'active workspaces' },
          ].map(s => (
            <div key={s.label} style={{ border: '1px solid var(--gray-200)', borderRadius: 12, padding: '20px 24px' }}>
              <p style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', margin: 0 }}>{s.value}</p>
              <p style={{ fontSize: 11, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gray-400)', margin: '4px 0 2px' }}>{s.label}</p>
              <p style={{ fontSize: 11, color: 'var(--gray-400)', margin: 0 }}>{s.sub}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, marginBottom: 24 }}>

          {/* Members */}
          <div style={{ border: '1px solid var(--gray-200)', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--gray-200)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>Members</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <input value={inviteEmail} onChange={e => setInviteEmail(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') sendInvite() }}
                  placeholder="Invite by email..."
                  style={{ border: '1px solid var(--gray-200)', borderRadius: 7, padding: '6px 12px', fontSize: 12, outline: 'none', width: 200 }} />
                <button onClick={sendInvite} style={{ padding: '6px 14px', borderRadius: 7, fontSize: 12, fontWeight: 700, cursor: 'pointer', background: inviteSent ? '#10b981' : 'var(--black)', color: 'var(--white)', border: 'none', transition: 'all 0.2s' }}>
                  {inviteSent ? 'Sent!' : 'Invite'}
                </button>
              </div>
            </div>
            {MEMBERS.map((m, i) => (
              <div key={m.id} style={{ padding: '16px 24px', borderBottom: i < MEMBERS.length - 1 ? '1px solid var(--gray-200)' : 'none', display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'white' }}>{m.avatar}</div>
                  <div style={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: '50%', border: '2px solid white', background: m.status === 'online' ? '#10b981' : m.status === 'away' ? '#f59e0b' : '#d1d5db' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</span>
                    <span style={{ fontSize: 11, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)' }}>{m.role}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, marginTop: 3 }}>
                    <span style={{ fontSize: 11, color: 'var(--gray-500)' }}>{m.memories.toLocaleString()} memories</span>
                    <span style={{ fontSize: 11, color: 'var(--gray-400)' }}>·</span>
                    <span style={{ fontSize: 11, color: 'var(--gray-500)' }}>top AI: <span style={{ color: AGENT_COLORS[m.topAI], fontWeight: 600 }}>{m.topAI}</span></span>
                    <span style={{ fontSize: 11, color: 'var(--gray-400)' }}>·</span>
                    <span style={{ fontSize: 11, color: 'var(--gray-400)' }}>{m.lastActive}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                  {m.spaces.map(s => {
                    const space = SHARED_SPACES.find(sp => sp.name === s)
                    return <div key={s} style={{ width: 8, height: 8, borderRadius: '50%', background: space?.color || '#888' }} title={s} />
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Shared spaces */}
            <div style={{ border: '1px solid var(--gray-200)', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--gray-200)' }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>Shared spaces</span>
              </div>
              {SHARED_SPACES.map((s, i) => {
                const cc = CLASS_COLORS[s.classification]
                return (
                  <div key={s.name} onClick={() => setSelectedSpace(selectedSpace === s.name ? null : s.name)}
                    style={{ padding: '14px 20px', borderBottom: i < SHARED_SPACES.length - 1 ? '1px solid var(--gray-200)' : 'none', cursor: 'pointer', background: selectedSpace === s.name ? '#fafafa' : 'transparent', transition: 'background 0.15s' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>{s.name}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 4, background: cc.bg, color: cc.text, border: `1px solid ${cc.border}`, fontFamily: 'var(--font-mono)', letterSpacing: '0.06em' }}>{s.classification}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--gray-400)', paddingLeft: 18 }}>
                      <span>{s.members} members</span>
                      <span>·</span>
                      <span>{s.memories.toLocaleString()} memories</span>
                      <span>·</span>
                      <span>{s.lastUpdated}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* AI usage breakdown */}
            <div style={{ border: '1px solid var(--gray-200)', borderRadius: 12, padding: '16px 20px' }}>
              <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 16 }}>Team AI usage</p>
              {Object.entries(
                MEMBERS.reduce((acc, m) => { acc[m.topAI] = (acc[m.topAI] || 0) + m.memories; return acc }, {} as Record<string, number>)
              ).sort((a, b) => b[1] - a[1]).map(([ai, count]) => (
                <div key={ai} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', textTransform: 'capitalize', color: AGENT_COLORS[ai] || '#888' }}>{ai}</span>
                    <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--gray-500)' }}>{count.toLocaleString()}</span>
                  </div>
                  <div style={{ height: 4, background: 'var(--gray-100)', borderRadius: 2 }}>
                    <div style={{ height: '100%', borderRadius: 2, background: AGENT_COLORS[ai] || '#888', width: `${(count / 1203) * 100}%`, transition: 'width 0.4s' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity feed */}
        <div style={{ border: '1px solid var(--gray-200)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--gray-200)' }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Live activity</span>
            <span style={{ fontSize: 11, color: 'var(--gray-400)', marginLeft: 8, fontFamily: 'var(--font-mono)' }}>real-time team memory events</span>
          </div>
          {ACTIVITY.map((a, i) => (
            <div key={i} style={{ padding: '14px 24px', borderBottom: i < ACTIVITY.length - 1 ? '1px solid var(--gray-200)' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: AGENT_COLORS[a.ai] || '#888', flexShrink: 0 }} />
              <span style={{ fontSize: 13, fontWeight: 600, minWidth: 120 }}>{a.member}</span>
              <span style={{ fontSize: 13, color: 'var(--gray-500)' }}>
                <span style={{ color: a.action === 'stored' ? '#2f9e44' : a.action === 'recalled' ? '#3b5bdb' : '#c2255c', fontWeight: 600 }}>{a.action}</span>
                {' '}&ldquo;{a.memory}&rdquo;{' '}
                via <span style={{ color: AGENT_COLORS[a.ai], fontWeight: 600 }}>{a.ai}</span>
              </span>
              <span style={{ fontSize: 11, color: 'var(--gray-400)', marginLeft: 'auto', flexShrink: 0, fontFamily: 'var(--font-mono)' }}>{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
