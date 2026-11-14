'use client'
import { UserButton } from '@clerk/nextjs'
import { useState } from 'react'
import Link from 'next/link'

const CLASSIFICATION_COLORS: Record<string, string> = {
  'TOP SECRET': '#dc2626',
  'SECRET': '#ea580c',
  'CONFIDENTIAL': '#d97706',
  'SENSITIVE': '#7c3aed',
  'UNCLASSIFIED': '#059669',
}

const RISK_COLORS = (score: number) =>
  score >= 80 ? '#dc2626' : score >= 50 ? '#d97706' : '#059669'

const AUDIT_LOGS = [
  { id: 'EVT-9041', user: 'Priya Nair', userId: 'PN', ai: 'chatgpt', action: 'recall', query: 'historical infiltration patterns eastern border', classification: 'SECRET', risk: 72, time: '09:14:02', flag: 'HIGH_VOLUME' },
  { id: 'EVT-9040', user: 'Lena Kovac', userId: 'LK', ai: 'mistral', action: 'store', query: 'adversary TTPs for red cell exercise 7', classification: 'TOP SECRET', risk: 91, time: '09:11:34', flag: 'SENSITIVE_TOPIC' },
  { id: 'EVT-9039', user: 'Sarah Chen', userId: 'SC', ai: 'claude', action: 'recall', query: 'surveillance protocol urban grid delta', classification: 'CONFIDENTIAL', risk: 34, time: '09:08:17', flag: null },
  { id: 'EVT-9038', user: 'Marcus Webb', userId: 'MW', ai: 'gemini', action: 'get_context', query: 'northern sector route clearance logistics', classification: 'CONFIDENTIAL', risk: 28, time: '08:57:51', flag: null },
  { id: 'EVT-9037', user: 'Lena Kovac', userId: 'LK', ai: 'claude', action: 'recall', query: 'encryption bypass method legacy comms', classification: 'TOP SECRET', risk: 97, time: '08:44:09', flag: 'AI_SWITCH' },
  { id: 'EVT-9036', user: 'James Okafor', userId: 'JO', ai: 'claude', action: 'get_profile', query: '—', classification: 'SENSITIVE', risk: 15, time: '08:31:22', flag: null },
  { id: 'EVT-9035', user: 'Priya Nair', userId: 'PN', ai: 'perplexity', action: 'recall', query: 'foreign national contact network analysis', classification: 'SECRET', risk: 68, time: '08:19:04', flag: 'SENSITIVE_TOPIC' },
  { id: 'EVT-9034', user: 'Tyler Brooks', userId: 'TB', ai: 'chatgpt', action: 'store', query: 'API integration specs for field device', classification: 'UNCLASSIFIED', risk: 12, time: '07:55:33', flag: null },
  { id: 'EVT-9033', user: 'Sarah Chen', userId: 'SC', ai: 'mistral', action: 'recall', query: 'biometric signature match protocol', classification: 'SECRET', risk: 55, time: '07:41:18', flag: 'AI_SWITCH' },
  { id: 'EVT-9032', user: 'Marcus Webb', userId: 'MW', ai: 'claude', action: 'recall', query: 'convoy deconfliction procedure night ops', classification: 'CONFIDENTIAL', risk: 31, time: '07:22:47', flag: null },
]

const ANOMALIES = [
  {
    id: 'ALT-301',
    severity: 'CRITICAL',
    type: 'Sensitive Topic Access',
    description: 'Lena Kovac queried "encryption bypass method legacy comms" under TOP SECRET. Unusual query for Red Team role.',
    user: 'Lena Kovac',
    time: '08:44 today',
    action: 'Review',
  },
  {
    id: 'ALT-300',
    severity: 'HIGH',
    type: 'AI Model Switch Detected',
    description: 'Lena Kovac switched from Mistral → Claude mid-session. 3 AI switches in 40 minutes — possible evasion pattern.',
    user: 'Lena Kovac',
    time: '08:44 today',
    action: 'Investigate',
  },
  {
    id: 'ALT-299',
    severity: 'HIGH',
    type: 'High Volume Queries',
    description: 'Priya Nair executed 34 recalls in 90 minutes — 4.2× above her baseline. Possible bulk data extraction.',
    user: 'Priya Nair',
    time: '09:14 today',
    action: 'Investigate',
  },
  {
    id: 'ALT-298',
    severity: 'MEDIUM',
    type: 'Cross-Space Access',
    description: 'Sarah Chen accessed Counterintel space without prior membership. Auto-granted via Director override.',
    user: 'Sarah Chen',
    time: 'Yesterday 22:07',
    action: 'Acknowledge',
  },
]

const CLASSIFICATION_SUMMARY = [
  { level: 'TOP SECRET', count: 312, pct: 9, color: '#dc2626' },
  { level: 'SECRET', count: 891, pct: 25, color: '#ea580c' },
  { level: 'CONFIDENTIAL', count: 1203, pct: 34, color: '#d97706' },
  { level: 'SENSITIVE', count: 847, pct: 24, color: '#7c3aed' },
  { level: 'UNCLASSIFIED', count: 311, pct: 8, color: '#059669' },
]

const MEMBERS_FOR_PURGE = [
  { id: 'SC', name: 'Sarah Chen', role: 'Lead Analyst', memories: 847 },
  { id: 'MW', name: 'Marcus Webb', role: 'Operations', memories: 612 },
  { id: 'PN', name: 'Priya Nair', role: 'Threat Intel', memories: 1203 },
  { id: 'JO', name: 'James Okafor', role: 'Director', memories: 391 },
  { id: 'LK', name: 'Lena Kovac', role: 'Red Team', memories: 988 },
  { id: 'TB', name: 'Tyler Brooks', role: 'Engineer', memories: 523 },
]

const SEVERITY_COLORS: Record<string, string> = {
  CRITICAL: '#dc2626',
  HIGH: '#ea580c',
  MEDIUM: '#d97706',
  LOW: '#059669',
}

function AvatarCircle({ initials, color }: { initials: string; color: string }) {
  return (
    <div style={{
      width: 28, height: 28, borderRadius: '50%', background: color + '22',
      border: `1.5px solid ${color}44`, display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontSize: 11, fontWeight: 600, color, flexShrink: 0,
    }}>{initials}</div>
  )
}

const AVATAR_COLORS: Record<string, string> = {
  SC: '#7c3aed', MW: '#0891b2', PN: '#059669', JO: '#dc2626', LK: '#d97706', TB: '#7c3aed',
}

export default function SecurityPage() {
  const [activeTab, setActiveTab] = useState<'audit' | 'anomalies' | 'classification' | 'purge'>('audit')
  const [purgeTarget, setPurgeTarget] = useState<string>('')
  const [purgeLevel, setPurgeLevel] = useState<string>('')
  const [confirmPurge, setConfirmPurge] = useState(false)
  const [purgeComplete, setPurgeComplete] = useState(false)
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([])

  const handlePurge = () => {
    if (!purgeTarget && !purgeLevel) return
    setPurgeComplete(true)
    setTimeout(() => { setPurgeComplete(false); setConfirmPurge(false); setPurgeTarget(''); setPurgeLevel('') }, 3000)
  }

  const dismiss = (id: string) => setDismissedAlerts(prev => [...prev, id])

  const totalMemories = CLASSIFICATION_SUMMARY.reduce((a, b) => a + b.count, 0)

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#e5e5e5', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Nav */}
      <nav style={{ borderBottom: '1px solid #1a1a1a', padding: '0 24px', display: 'flex', alignItems: 'center', height: 56, gap: 32 }}>
        <Link href="/dashboard" style={{ fontSize: 15, fontWeight: 700, color: '#fff', textDecoration: 'none', letterSpacing: '-0.3px' }}>
          engram
        </Link>
        <div style={{ display: 'flex', gap: 24, flex: 1 }}>
          {[
            { href: '/dashboard', label: 'Dashboard' },
            { href: '/memories', label: 'Memories' },
            { href: '/patterns', label: 'Patterns' },
            { href: '/team', label: 'Team' },
            { href: '/security', label: 'Security' },
          ].map(({ href, label }) => (
            <Link key={href} href={href} style={{
              fontSize: 13, color: href === '/security' ? '#fff' : '#666',
              textDecoration: 'none', fontWeight: href === '/security' ? 600 : 400,
              borderBottom: href === '/security' ? '2px solid #dc2626' : '2px solid transparent',
              paddingBottom: 2,
            }}>{label}</Link>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#dc2626', background: '#dc262610', padding: '3px 10px', borderRadius: 4, border: '1px solid #dc262630' }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#dc2626' }} />
            SECURITY OPS
          </div>
          <UserButton />
        </div>
      </nav>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '-0.5px' }}>
              Security &amp; Compliance
            </h1>
            <p style={{ fontSize: 13, color: '#555', margin: '4px 0 0', fontFamily: 'monospace' }}>
              UNIT: ECHO-7 &nbsp;·&nbsp; CLEARANCE: TOP SECRET/SCI &nbsp;·&nbsp; AUDIT TRAIL: ACTIVE
            </p>
          </div>
          <button
            onClick={() => alert('Compliance report downloaded.')}
            style={{ padding: '8px 16px', background: 'transparent', border: '1px solid #333', borderRadius: 6, color: '#ccc', fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
          >
            ↓ Export Compliance Report
          </button>
        </div>

        {/* Top Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 28 }}>
          {[
            { label: 'Total Memory Events', value: '3,564', sub: 'last 30 days', color: '#fff' },
            { label: 'Active Anomalies', value: anomalies_active(), sub: `${ANOMALIES.filter(a => a.severity === 'CRITICAL').length} critical`, color: '#dc2626' },
            { label: 'TOP SECRET Recalls', value: '47', sub: 'today', color: '#dc2626' },
            { label: 'AI Switches Flagged', value: '12', sub: 'this week', color: '#d97706' },
          ].map(stat => (
            <div key={stat.label} style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: '16px 20px' }}>
              <div style={{ fontSize: 11, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stat.label}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: stat.color, letterSpacing: '-0.5px' }}>{stat.value}</div>
              <div style={{ fontSize: 11, color: '#444', marginTop: 2 }}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 2, marginBottom: 20, background: '#111', border: '1px solid #1e1e1e', borderRadius: 8, padding: 4, width: 'fit-content' }}>
          {([
            { key: 'audit', label: 'Audit Log' },
            { key: 'anomalies', label: `Anomalies ${ANOMALIES.filter(a => !dismissedAlerts.includes(a.id)).length > 0 ? `(${ANOMALIES.filter(a => !dismissedAlerts.includes(a.id)).length})` : ''}` },
            { key: 'classification', label: 'Classification' },
            { key: 'purge', label: 'Data Controls' },
          ] as const).map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              style={{
                padding: '6px 16px', borderRadius: 6, border: 'none', cursor: 'pointer',
                background: activeTab === tab.key ? '#1e1e1e' : 'transparent',
                color: activeTab === tab.key ? '#fff' : '#555',
                fontSize: 13, fontWeight: activeTab === tab.key ? 600 : 400,
              }}
            >{tab.label}</button>
          ))}
        </div>

        {/* AUDIT LOG */}
        {activeTab === 'audit' && (
          <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid #1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Live Audit Trail</span>
              <span style={{ fontSize: 11, color: '#444', fontFamily: 'monospace' }}>AUTO-REFRESH: ON &nbsp;·&nbsp; Showing last 10 events</span>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ background: '#0d0d0d' }}>
                  {['Event ID', 'User', 'AI Model', 'Action', 'Query', 'Classification', 'Risk', 'Time', 'Flag'].map(h => (
                    <th key={h} style={{ padding: '8px 14px', textAlign: 'left', color: '#444', fontWeight: 500, borderBottom: '1px solid #1a1a1a', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {AUDIT_LOGS.map((log, i) => (
                  <tr key={log.id} style={{ borderBottom: '1px solid #141414', background: i % 2 === 0 ? 'transparent' : '#0d0d0d' }}>
                    <td style={{ padding: '10px 14px', fontFamily: 'monospace', color: '#555', fontSize: 11 }}>{log.id}</td>
                    <td style={{ padding: '10px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <AvatarCircle initials={log.userId} color={AVATAR_COLORS[log.userId]} />
                        <span style={{ color: '#ccc', whiteSpace: 'nowrap' }}>{log.user}</span>
                      </div>
                    </td>
                    <td style={{ padding: '10px 14px', color: '#888', textTransform: 'capitalize' }}>{log.ai}</td>
                    <td style={{ padding: '10px 14px' }}>
                      <span style={{
                        fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 4,
                        background: log.action === 'store' ? '#1a3a2a' : log.action === 'recall' ? '#1a1a3a' : '#2a1a1a',
                        color: log.action === 'store' ? '#4ade80' : log.action === 'recall' ? '#818cf8' : '#f87171',
                      }}>{log.action.toUpperCase()}</span>
                    </td>
                    <td style={{ padding: '10px 14px', color: '#666', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{log.query}</td>
                    <td style={{ padding: '10px 14px' }}>
                      <span style={{
                        fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 3,
                        background: (CLASSIFICATION_COLORS[log.classification] || '#555') + '22',
                        color: CLASSIFICATION_COLORS[log.classification] || '#aaa',
                        border: `1px solid ${(CLASSIFICATION_COLORS[log.classification] || '#555')}44`,
                      }}>{log.classification}</span>
                    </td>
                    <td style={{ padding: '10px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 36, height: 4, borderRadius: 2, background: '#1a1a1a', overflow: 'hidden' }}>
                          <div style={{ width: `${log.risk}%`, height: '100%', background: RISK_COLORS(log.risk), borderRadius: 2 }} />
                        </div>
                        <span style={{ fontSize: 11, fontFamily: 'monospace', color: RISK_COLORS(log.risk) }}>{log.risk}</span>
                      </div>
                    </td>
                    <td style={{ padding: '10px 14px', fontFamily: 'monospace', color: '#555', fontSize: 11, whiteSpace: 'nowrap' }}>{log.time}</td>
                    <td style={{ padding: '10px 14px' }}>
                      {log.flag ? (
                        <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 3, background: '#3a1a1a', color: '#f87171' }}>
                          {log.flag.replace('_', ' ')}
                        </span>
                      ) : <span style={{ color: '#333' }}>—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ANOMALIES */}
        {activeTab === 'anomalies' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {ANOMALIES.filter(a => !dismissedAlerts.includes(a.id)).length === 0 && (
              <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 40, textAlign: 'center', color: '#444' }}>
                All anomalies cleared
              </div>
            )}
            {ANOMALIES.filter(a => !dismissedAlerts.includes(a.id)).map(alert => (
              <div key={alert.id} style={{
                background: '#111', border: `1px solid ${SEVERITY_COLORS[alert.severity]}33`,
                borderLeft: `3px solid ${SEVERITY_COLORS[alert.severity]}`, borderRadius: 10, padding: '20px 24px',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <span style={{
                        fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 3,
                        background: SEVERITY_COLORS[alert.severity] + '22', color: SEVERITY_COLORS[alert.severity],
                      }}>{alert.severity}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{alert.type}</span>
                      <span style={{ fontSize: 11, color: '#444', fontFamily: 'monospace', marginLeft: 'auto' }}>{alert.id}</span>
                    </div>
                    <p style={{ fontSize: 13, color: '#888', margin: '0 0 12px', lineHeight: 1.5 }}>{alert.description}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 11, color: '#555' }}>
                      <span>User: <span style={{ color: '#aaa' }}>{alert.user}</span></span>
                      <span>Detected: <span style={{ color: '#aaa' }}>{alert.time}</span></span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                    <button onClick={() => dismiss(alert.id)} style={{ padding: '6px 14px', background: 'transparent', border: '1px solid #333', borderRadius: 6, color: '#666', fontSize: 12, cursor: 'pointer' }}>
                      Dismiss
                    </button>
                    <button style={{ padding: '6px 14px', background: SEVERITY_COLORS[alert.severity] + '22', border: `1px solid ${SEVERITY_COLORS[alert.severity]}44`, borderRadius: 6, color: SEVERITY_COLORS[alert.severity], fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>
                      {alert.action}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CLASSIFICATION */}
        {activeTab === 'classification' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 20 }}>Memory Classification Breakdown</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {CLASSIFICATION_SUMMARY.map(c => (
                  <div key={c.level}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: c.color }}>{c.level}</span>
                      <span style={{ fontSize: 11, color: '#555', fontFamily: 'monospace' }}>{c.count.toLocaleString()} memories ({c.pct}%)</span>
                    </div>
                    <div style={{ height: 6, background: '#1a1a1a', borderRadius: 3 }}>
                      <div style={{ width: `${c.pct}%`, height: '100%', background: c.color, borderRadius: 3 }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #1a1a1a', fontSize: 12, color: '#555', display: 'flex', justifyContent: 'space-between' }}>
                <span>Total memories stored</span>
                <span style={{ color: '#aaa', fontFamily: 'monospace', fontWeight: 600 }}>{totalMemories.toLocaleString()}</span>
              </div>
            </div>

            <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 20 }}>Access by Classification Level</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { level: 'TOP SECRET', readers: ['James Okafor', 'Lena Kovac'], icon: '🔴' },
                  { level: 'SECRET', readers: ['Priya Nair', 'Sarah Chen', 'Lena Kovac'], icon: '🟠' },
                  { level: 'CONFIDENTIAL', readers: ['All members'], icon: '🟡' },
                  { level: 'SENSITIVE', readers: ['All members'], icon: '🟣' },
                  { level: 'UNCLASSIFIED', readers: ['All members'], icon: '🟢' },
                ].map(item => (
                  <div key={item.level} style={{ padding: '10px 14px', background: '#0d0d0d', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 14 }}>{item.icon}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: CLASSIFICATION_COLORS[item.level] }}>{item.level}</span>
                    </div>
                    <span style={{ fontSize: 11, color: '#555' }}>{item.readers.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 24, gridColumn: '1 / -1' }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 16 }}>AI Model Access by Classification</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
                {[
                  { ai: 'Claude', levels: ['UNCLASSIFIED', 'SENSITIVE', 'CONFIDENTIAL', 'SECRET', 'TOP SECRET'] },
                  { ai: 'ChatGPT', levels: ['UNCLASSIFIED', 'SENSITIVE', 'CONFIDENTIAL'] },
                  { ai: 'Gemini', levels: ['UNCLASSIFIED', 'SENSITIVE'] },
                  { ai: 'Mistral', levels: ['UNCLASSIFIED', 'SENSITIVE', 'CONFIDENTIAL', 'SECRET'] },
                  { ai: 'Perplexity', levels: ['UNCLASSIFIED', 'SENSITIVE'] },
                ].map(ai => (
                  <div key={ai.ai} style={{ background: '#0d0d0d', borderRadius: 8, padding: '12px 14px' }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#ccc', marginBottom: 8 }}>{ai.ai}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {['TOP SECRET', 'SECRET', 'CONFIDENTIAL', 'SENSITIVE', 'UNCLASSIFIED'].map(lvl => (
                        <div key={lvl} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10 }}>
                          <div style={{
                            width: 7, height: 7, borderRadius: '50%',
                            background: ai.levels.includes(lvl) ? CLASSIFICATION_COLORS[lvl] : '#222',
                          }} />
                          <span style={{ color: ai.levels.includes(lvl) ? '#888' : '#333' }}>{lvl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* DATA CONTROLS / PURGE */}
        {activeTab === 'purge' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {purgeComplete && (
              <div style={{ padding: '12px 20px', background: '#0a2a1a', border: '1px solid #1a4a2a', borderRadius: 8, color: '#4ade80', fontSize: 13 }}>
                ✓ Purge executed. {purgeTarget ? `${MEMBERS_FOR_PURGE.find(m => m.id === purgeTarget)?.name}'s memories` : `${purgeLevel}-classified memories`} have been permanently deleted. Logged in audit trail.
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {/* Purge by user */}
              <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 4 }}>Purge by Member</div>
                <div style={{ fontSize: 12, color: '#555', marginBottom: 16 }}>Permanently delete all memories for a user. Irreversible.</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                  {MEMBERS_FOR_PURGE.map(m => (
                    <div
                      key={m.id}
                      onClick={() => { setPurgeTarget(m.id); setPurgeLevel(''); setConfirmPurge(false) }}
                      style={{
                        padding: '10px 14px', borderRadius: 8, cursor: 'pointer',
                        background: purgeTarget === m.id ? '#3a1a1a' : '#0d0d0d',
                        border: `1px solid ${purgeTarget === m.id ? '#dc262644' : '#1a1a1a'}`,
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <AvatarCircle initials={m.id} color={AVATAR_COLORS[m.id]} />
                        <div>
                          <div style={{ fontSize: 12, color: '#ccc', fontWeight: 500 }}>{m.name}</div>
                          <div style={{ fontSize: 11, color: '#555' }}>{m.role}</div>
                        </div>
                      </div>
                      <span style={{ fontSize: 11, color: '#555', fontFamily: 'monospace' }}>{m.memories.toLocaleString()} memories</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Purge by classification */}
              <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 4 }}>Purge by Classification</div>
                <div style={{ fontSize: 12, color: '#555', marginBottom: 16 }}>Wipe all memories at a classification level. Irreversible.</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                  {CLASSIFICATION_SUMMARY.map(c => (
                    <div
                      key={c.level}
                      onClick={() => { setPurgeLevel(c.level); setPurgeTarget(''); setConfirmPurge(false) }}
                      style={{
                        padding: '10px 14px', borderRadius: 8, cursor: 'pointer',
                        background: purgeLevel === c.level ? '#3a1a1a' : '#0d0d0d',
                        border: `1px solid ${purgeLevel === c.level ? c.color + '44' : '#1a1a1a'}`,
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      }}
                    >
                      <span style={{ fontSize: 12, fontWeight: 700, color: c.color }}>{c.level}</span>
                      <span style={{ fontSize: 11, color: '#555', fontFamily: 'monospace' }}>{c.count.toLocaleString()} memories</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Confirm & execute */}
            {(purgeTarget || purgeLevel) && !purgeComplete && (
              <div style={{ background: '#1a0a0a', border: '1px solid #3a1a1a', borderRadius: 10, padding: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#dc2626', marginBottom: 8 }}>
                  ⚠ Confirm Purge
                </div>
                <p style={{ fontSize: 13, color: '#888', margin: '0 0 16px' }}>
                  {purgeTarget
                    ? `This will permanently delete all ${MEMBERS_FOR_PURGE.find(m => m.id === purgeTarget)?.memories} memories belonging to ${MEMBERS_FOR_PURGE.find(m => m.id === purgeTarget)?.name}. This action cannot be undone.`
                    : `This will permanently delete all ${CLASSIFICATION_SUMMARY.find(c => c.level === purgeLevel)?.count} ${purgeLevel}-classified memories across all users. This action cannot be undone.`
                  }
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#888', cursor: 'pointer' }}>
                    <input type="checkbox" checked={confirmPurge} onChange={e => setConfirmPurge(e.target.checked)} />
                    I understand this action is permanent and irreversible
                  </label>
                  <div style={{ flex: 1 }} />
                  <button onClick={() => { setPurgeTarget(''); setPurgeLevel(''); setConfirmPurge(false) }} style={{ padding: '8px 16px', background: 'transparent', border: '1px solid #333', borderRadius: 6, color: '#666', fontSize: 12, cursor: 'pointer' }}>
                    Cancel
                  </button>
                  <button
                    onClick={handlePurge}
                    disabled={!confirmPurge}
                    style={{ padding: '8px 16px', background: confirmPurge ? '#dc2626' : '#3a1a1a', border: 'none', borderRadius: 6, color: confirmPurge ? '#fff' : '#555', fontSize: 12, fontWeight: 600, cursor: confirmPurge ? 'pointer' : 'not-allowed' }}
                  >
                    Execute Purge
                  </button>
                </div>
              </div>
            )}

            {/* Legal hold */}
            <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 4 }}>Legal Hold &amp; Retention</div>
              <div style={{ fontSize: 12, color: '#555', marginBottom: 16 }}>Memories under hold are exempt from purge and deletion commands.</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {['30 days', '90 days', '1 year', 'Indefinite'].map(period => (
                  <button key={period} style={{ padding: '7px 14px', background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 6, color: '#888', fontSize: 12, cursor: 'pointer' }}>
                    Hold: {period}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

function anomalies_active() {
  return ANOMALIES.filter(a => a.severity === 'CRITICAL' || a.severity === 'HIGH').length.toString()
}
