'use client'
import { UserButton, useAuth, useUser } from '@clerk/nextjs'
import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'

const API = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://backend-wine-phi-85.vercel.app'

const RISK_COLOR = (s: number) => s >= 70 ? '#dc2626' : s >= 40 ? '#d97706' : '#059669'
const SEV_COLOR: Record<string, string> = { CRITICAL: '#dc2626', HIGH: '#ea580c', MEDIUM: '#d97706', LOW: '#059669' }

const CAT_LABELS: Record<string, string> = {
  work: 'Work', tech: 'Tech', personal: 'Personal', learning: 'Learning',
  preferences: 'Preferences', projects: 'Projects', people: 'People', other: 'Other',
}

const WEBHOOK_TYPES = [
  { value: 'splunk', label: 'Splunk HEC', hint: 'HTTP Event Collector token as secret' },
  { value: 'sentinel', label: 'Azure Sentinel', hint: 'Logic Apps HTTP trigger URL' },
  { value: 'slack', label: 'Slack', hint: 'Incoming Webhook URL (no secret needed)' },
  { value: 'pagerduty', label: 'PagerDuty', hint: 'Integration key as secret' },
]

type AuditEvent = {
  id: string; action: string; query: string | null; ai_model: string | null;
  risk_score: number; flags: string[]; created_at: string;
}
type Anomaly = { id: string; severity: string; type: string; description: string; time: string }
type Stats = { totalEvents: number; highRiskCount: number; sensitiveCount: number; recentCount: number }
type WebhookConfig = { id: string; name: string; type: string; url: string; enabled: boolean; created_at: string }
type ManyShotResult = { risk: 'none' | 'low' | 'medium' | 'high'; dailyGrowthRate: number; accumulatedChars: number; baselineChars: number; sessionCount: number; longestSession: number; onset: string | null; summary: string }

type TeamMember = { id: string; user_id: string | null; email: string; role: string; status: string; memory_count: number; joined_at: string | null }
type TeamActivity = { user_id: string; content: string; mem_type: string; src_agent: string | null; tgt_agent: string | null; created_at: string; category: string }
type TeamData = { team: { id: string; name: string; owner_id: string } | null; members: TeamMember[]; pendingInvites: TeamMember[] }

export default function SecurityPage() {
  const { getToken, userId } = useAuth()
  const { user } = useUser()
  const [tab, setTab] = useState<'audit' | 'anomalies' | 'purge' | 'integrations' | 'team'>('audit')
  const [events, setEvents] = useState<AuditEvent[]>([])
  const [anomalies, setAnomalies] = useState<Anomaly[]>([])
  const [stats, setStats] = useState<Stats>({ totalEvents: 0, highRiskCount: 0, sensitiveCount: 0, recentCount: 0 })
  const [dismissed, setDismissed] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [purgeCategory, setPurgeCategory] = useState('')
  const [confirmPurge, setConfirmPurge] = useState(false)
  const [purging, setPurging] = useState(false)
  const [purgeMsg, setPurgeMsg] = useState('')
  const [memories, setMemories] = useState<{ category: string; count: number }[]>([])
  const [manyShot, setManyShot] = useState<ManyShotResult | null>(null)
  const [webhooks, setWebhooks] = useState<WebhookConfig[]>([])
  const [whForm, setWhForm] = useState({ name: '', type: 'slack', url: '', secret: '' })
  const [whSaving, setWhSaving] = useState(false)
  const [whMsg, setWhMsg] = useState('')
  const [testing, setTesting] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [teamData, setTeamData] = useState<TeamData>({ team: null, members: [], pendingInvites: [] })
  const [teamActivity, setTeamActivity] = useState<TeamActivity[]>([])
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteStatus, setInviteStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [inviteErr, setInviteErr] = useState('')
  const [teamName, setTeamName] = useState('')
  const [creating, setCreating] = useState(false)

  const load = useCallback(async () => {
    setLoadError(null)
    try {
      const token = await getToken()
      if (!token) { setLoadError('Not authenticated — please sign in'); setLoading(false); return }
      const h = { Authorization: `Bearer ${token}` }
      const [evRes, anRes, stRes, memRes, whRes, msRes, teamRes, teamActRes] = await Promise.all([
        fetch(`${API}/security/audit`, { headers: h }),
        fetch(`${API}/security/anomalies`, { headers: h }),
        fetch(`${API}/security/stats`, { headers: h }),
        fetch(`${API}/memory/list`, { headers: h }),
        fetch(`${API}/security/webhooks`, { headers: h }),
        fetch(`${API}/security/manyshot`, { headers: h }),
        fetch(`${API}/team`, { headers: h }),
        fetch(`${API}/team/activity`, { headers: h }),
      ])
      if (!evRes.ok) {
        const d = await evRes.json().catch(() => ({}))
        setLoadError(d.error || `Backend error ${evRes.status}`)
      } else {
        const d = await evRes.json(); setEvents(d.events || [])
      }
      if (anRes.ok) { const d = await anRes.json(); setAnomalies(d.anomalies || []) }
      if (stRes.ok) setStats(await stRes.json())
      if (msRes.ok) setManyShot(await msRes.json())
      if (memRes.ok) {
        const d = await memRes.json()
        const counts: Record<string, number> = {}
        for (const m of d.memories || []) counts[m.category || 'other'] = (counts[m.category || 'other'] || 0) + 1
        setMemories(Object.entries(counts).map(([category, count]) => ({ category, count })).sort((a, b) => b.count - a.count))
      }
      if (whRes.ok) { const d = await whRes.json(); setWebhooks(d.webhooks || []) }
      if (teamRes.ok) setTeamData(await teamRes.json())
      if (teamActRes.ok) { const d = await teamActRes.json(); setTeamActivity(d.activity || []) }
    } catch (e: any) {
      setLoadError(e.message || 'Network error')
    } finally {
      setLoading(false)
    }
  }, [getToken])

  useEffect(() => { load() }, [load])

  async function doPurge() {
    if (!confirmPurge) return
    setPurging(true)
    try {
      const token = await getToken()
      const body: Record<string, string> = {}
      if (purgeCategory) body.category = purgeCategory
      const res = await fetch(`${API}/security/purge`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (res.ok) {
        setPurgeMsg(`✓ ${purgeCategory ? `${CAT_LABELS[purgeCategory] || purgeCategory} memories` : 'All memories'} purged. Logged in audit trail.`)
        setPurgeCategory(''); setConfirmPurge(false); load()
      }
    } finally { setPurging(false) }
  }

  async function addWebhook(e: React.FormEvent) {
    e.preventDefault()
    if (!whForm.name || !whForm.url) return
    setWhSaving(true); setWhMsg('')
    try {
      const token = await getToken()
      const res = await fetch(`${API}/security/webhooks`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(whForm),
      })
      const d = await res.json()
      if (res.ok) { setWhMsg('✓ Webhook saved'); setWhForm({ name: '', type: 'slack', url: '', secret: '' }); load() }
      else setWhMsg(d.error || 'Failed to save')
    } finally { setWhSaving(false) }
  }

  async function deleteWebhook(id: string) {
    const token = await getToken()
    await fetch(`${API}/security/webhooks/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    load()
  }

  async function testWebhooks() {
    setTesting(true); setWhMsg('')
    try {
      const token = await getToken()
      const res = await fetch(`${API}/security/webhooks/test/test`, {
        method: 'POST', headers: { Authorization: `Bearer ${token}` }
      })
      const d = await res.json()
      setWhMsg(res.ok ? '✓ Test payload fired to all webhooks' : d.error || 'Test failed')
    } finally { setTesting(false) }
  }

  function exportReport() {
    const userEmail = user?.emailAddresses?.[0]?.emailAddress || 'user'
    const html = `<!DOCTYPE html>
<html><head>
<title>Engram Audit Report — ${new Date().toLocaleDateString()}</title>
<style>
  body{font-family:'Courier New',monospace;background:#fff;color:#000;max-width:960px;margin:0 auto;padding:40px;font-size:12px}
  h1{font-size:18px;border-bottom:2px solid #000;padding-bottom:8px;margin-bottom:4px}
  .meta{font-size:10px;color:#666;margin-bottom:24px}
  .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:24px}
  .stat{border:1px solid #ddd;padding:10px;border-radius:4px}
  .stat-label{font-size:9px;text-transform:uppercase;color:#999;letter-spacing:.5px}
  .stat-value{font-size:20px;font-weight:bold;margin-top:3px}
  .anomaly{border-left:3px solid #dc2626;padding:8px 12px;margin-bottom:8px;background:#fef2f2}
  table{width:100%;border-collapse:collapse;margin-top:8px}
  th{background:#f5f5f5;padding:7px 8px;text-align:left;border:1px solid #ddd;font-weight:bold;font-size:10px;text-transform:uppercase}
  td{padding:6px 8px;border:1px solid #eee;vertical-align:top}
  tr:nth-child(even){background:#fafafa}
  .rh{color:#dc2626;font-weight:bold} .rm{color:#d97706} .rl{color:#059669}
  .flag{background:#fee2e2;color:#991b1b;padding:1px 5px;border-radius:2px;font-size:9px;white-space:nowrap}
  .footer{margin-top:24px;font-size:9px;color:#999;border-top:1px solid #ddd;padding-top:8px}
  @media print{body{padding:20px} @page{margin:1.5cm}}
</style>
</head><body>
<h1>◈ Engram — Security Audit Report</h1>
<div class="meta">Generated: ${new Date().toUTCString()} &nbsp;·&nbsp; Period: Last 30 days &nbsp;·&nbsp; User: ${userEmail}</div>
<div class="stats">
  <div class="stat"><div class="stat-label">Total Events (30d)</div><div class="stat-value">${stats.totalEvents}</div></div>
  <div class="stat"><div class="stat-label">High Risk Events</div><div class="stat-value" style="color:${stats.highRiskCount > 0 ? '#dc2626' : '#000'}">${stats.highRiskCount}</div></div>
  <div class="stat"><div class="stat-label">Sensitive Topics</div><div class="stat-value">${stats.sensitiveCount}</div></div>
  <div class="stat"><div class="stat-label">Active Anomalies</div><div class="stat-value" style="color:${anomalies.length > 0 ? '#dc2626' : '#059669'}">${anomalies.length}</div></div>
</div>
${anomalies.length > 0 ? `<h2 style="font-size:13px;margin:16px 0 8px">Active Anomalies</h2>${anomalies.map(a => `<div class="anomaly"><strong>[${a.severity}] ${a.type}</strong><br>${a.description}</div>`).join('')}` : ''}
<h2 style="font-size:13px;margin:16px 0 8px">Audit Trail — ${events.length} events</h2>
<table><thead><tr><th>#</th><th>Timestamp (UTC)</th><th>Action</th><th>AI Model</th><th>Risk</th><th>Flags</th><th>Query Preview</th></tr></thead>
<tbody>${events.map((e, i) => `<tr><td>${i + 1}</td><td style="white-space:nowrap">${new Date(e.created_at).toUTCString()}</td><td><strong>${e.action.toUpperCase()}</strong></td><td>${e.ai_model || '—'}</td><td class="${e.risk_score >= 70 ? 'rh' : e.risk_score >= 40 ? 'rm' : 'rl'}">${e.risk_score}/100</td><td>${e.flags?.map(f => `<span class="flag">${f}</span>`).join(' ') || '—'}</td><td style="max-width:200px">${e.query ? e.query.slice(0, 80) + (e.query.length > 80 ? '…' : '') : '—'}</td></tr>`).join('')}</tbody></table>
<div class="footer">Engram Cross-AI Behavioral Telemetry &nbsp;·&nbsp; crossagent.si &nbsp;·&nbsp; Chain of Custody: All events are immutable once written to audit log. This report reflects the state at time of export.</div>
</body></html>`
    const win = window.open('', '_blank')
    if (win) { win.document.write(html); win.document.close(); win.print() }
  }

  const totalMem = memories.reduce((s, m) => s + m.count, 0)
  const maxMem = memories[0]?.count || 1

  function teamTimeAgo(iso: string) {
    const diff = Date.now() - new Date(iso).getTime()
    if (diff < 60000) return 'just now'
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    return `${Math.floor(diff / 86400000)}d ago`
  }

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

  return (
    <div style={{ minHeight: '100vh', background: '#f7f7f5', color: '#0d0d0d', fontFamily: 'system-ui,-apple-system,sans-serif' }}>
      <nav className="dash-nav">
        <div className="dash-nav-inner">
          <Link href="/" className="dash-logo"><span style={{ color: '#22c55e' }}>◈</span> engram</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            {[
              { href: '/dashboard', label: 'Dashboard' },
              { href: '/memories', label: 'Memories' },
              { href: '/patterns', label: 'Patterns' },
              { href: '/security', label: 'Security' },
            ].map(({ href, label }) => (
              <Link key={href} href={href} style={{
                fontSize: 13, color: href === '/security' ? '#0d0d0d' : '#888', textDecoration: 'none',
                fontWeight: href === '/security' ? 600 : 400,
              }}>{label}</Link>
            ))}
            <Link href="/dashboard" title="Settings" style={{ color: '#888', textDecoration: 'none', fontSize: 16, lineHeight: 1 }}>⚙</Link>
            <UserButton />
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '88px 24px 32px' }}>
        {loadError && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '12px 16px', marginBottom: 24, fontSize: 13, color: '#dc2626', fontFamily: 'monospace' }}>
            ⚠ {loadError}
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#0d0d0d', margin: 0 }}>Security &amp; Team</h1>
            <p style={{ fontSize: 13, color: '#888', margin: '4px 0 0', fontFamily: 'monospace' }}>AUDIT TRAIL · ANOMALY DETECTION · SIEM WEBHOOKS · TEAM MANAGEMENT</p>
          </div>
          <button onClick={load} style={{ padding: '8px 16px', background: 'transparent', border: '1px solid #e4e4e0', borderRadius: 6, color: '#666', fontSize: 12, cursor: 'pointer' }}>↻ Refresh</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 28 }}>
          {[
            { label: 'Total Events (30d)', value: loading ? '…' : stats.totalEvents.toLocaleString(), color: '#0d0d0d', sub: null },
            { label: 'Active Anomalies', value: loading ? '…' : anomalies.length.toString(), color: anomalies.length > 0 ? '#dc2626' : '#059669', sub: null },
            { label: 'High Risk Events', value: loading ? '…' : stats.highRiskCount.toLocaleString(), color: stats.highRiskCount > 0 ? '#d97706' : '#0d0d0d', sub: null },
            { label: 'SIEM Webhooks', value: loading ? '…' : webhooks.length.toString(), color: webhooks.length > 0 ? '#059669' : '#888', sub: null },
            {
              label: 'Many-Shot Risk',
              value: loading ? '…' : (manyShot?.risk === 'none' ? 'CLEAR' : (manyShot?.risk ?? '—').toUpperCase()),
              color: !manyShot || manyShot.risk === 'none' ? '#059669' : manyShot.risk === 'low' ? '#d97706' : manyShot.risk === 'medium' ? '#ea580c' : '#dc2626',
              sub: manyShot && manyShot.risk !== 'none' ? `${manyShot.dailyGrowthRate > 0 ? '+' : ''}${manyShot.dailyGrowthRate}%/day` : null,
            },
          ].map(s => (
            <div key={s.label} style={{ background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 10, padding: '16px 20px' }}>
              <div style={{ fontSize: 11, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</div>
              {s.sub && <div style={{ fontSize: 10, color: '#ea580c', marginTop: 2, fontFamily: 'monospace' }}>{s.sub}</div>}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 2, marginBottom: 20, background: '#f0f0ed', border: '1px solid #e4e4e0', borderRadius: 8, padding: 4, width: 'fit-content' }}>
          {([
            { key: 'audit', label: 'Audit Log' },
            { key: 'anomalies', label: `Anomalies${anomalies.filter(a => !dismissed.includes(a.id)).length > 0 ? ` (${anomalies.filter(a => !dismissed.includes(a.id)).length})` : ''}` },
            { key: 'team', label: `Team${teamData.members.length > 0 ? ` (${teamData.members.length})` : ''}` },
            { key: 'purge', label: 'Data Controls' },
            { key: 'integrations', label: `Integrations${webhooks.length > 0 ? ` (${webhooks.length})` : ''}` },
          ] as const).map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ padding: '6px 16px', borderRadius: 6, border: 'none', cursor: 'pointer', background: tab === t.key ? '#ffffff' : 'transparent', color: tab === t.key ? '#0d0d0d' : '#888', fontSize: 13, fontWeight: tab === t.key ? 600 : 400 }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* AUDIT LOG */}
        {tab === 'audit' && (
          <div style={{ background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid #1a1a1a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#0d0d0d' }}>Live Audit Trail</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 11, color: '#444', fontFamily: 'monospace' }}>Showing last {events.length} events</span>
                <button onClick={exportReport} style={{ padding: '5px 14px', background: '#f0f0ed', border: '1px solid #e4e4e0', borderRadius: 6, color: '#666', fontSize: 12, cursor: 'pointer' }}>
                  ↓ Export PDF
                </button>
              </div>
            </div>
            {loading ? (
              <div style={{ padding: 32, textAlign: 'center', color: '#444' }}>Loading…</div>
            ) : events.length === 0 ? (
              <div style={{ padding: 40, textAlign: 'center', color: '#444', fontSize: 13 }}>No events yet. Use the API or MCP server to start building your audit trail.</div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ background: '#f9f9f7' }}>
                    {['Action', 'AI Model', 'Query', 'Risk', 'Flags', 'Time'].map(h => (
                      <th key={h} style={{ padding: '8px 14px', textAlign: 'left', color: '#888', fontWeight: 500, borderBottom: '1px solid #e4e4e0', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {events.map((e, i) => (
                    <tr key={e.id} style={{ borderBottom: '1px solid #f0f0ed', background: i % 2 === 0 ? 'transparent' : '#f9f9f7' }}>
                      <td style={{ padding: '10px 14px' }}>
                        <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 4, background: e.action === 'store' ? '#dcfce7' : e.action === 'search' ? '#eff6ff' : e.action === 'relay' ? '#faf5ff' : '#fefce8', color: e.action === 'store' ? '#15803d' : e.action === 'search' ? '#1d4ed8' : e.action === 'relay' ? '#7e22ce' : '#a16207' }}>{e.action.toUpperCase()}</span>
                      </td>
                      <td style={{ padding: '10px 14px', color: '#888', textTransform: 'capitalize' }}>{e.ai_model || '—'}</td>
                      <td style={{ padding: '10px 14px', color: '#666', maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.query || '—'}</td>
                      <td style={{ padding: '10px 14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div style={{ width: 36, height: 4, borderRadius: 2, background: '#e4e4e0', overflow: 'hidden' }}>
                            <div style={{ width: `${e.risk_score}%`, height: '100%', background: RISK_COLOR(e.risk_score), borderRadius: 2 }} />
                          </div>
                          <span style={{ fontSize: 11, fontFamily: 'monospace', color: RISK_COLOR(e.risk_score) }}>{e.risk_score}</span>
                        </div>
                      </td>
                      <td style={{ padding: '10px 14px' }}>
                        {e.flags?.length > 0 ? e.flags.map(f => <span key={f} style={{ fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 3, background: '#fee2e2', color: '#dc2626', marginRight: 4 }}>{f.replace('_', ' ')}</span>) : <span style={{ color: '#888' }}>—</span>}
                      </td>
                      <td style={{ padding: '10px 14px', fontFamily: 'monospace', color: '#555', fontSize: 11, whiteSpace: 'nowrap' }}>{new Date(e.created_at).toLocaleTimeString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ANOMALIES */}
        {tab === 'anomalies' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {anomalies.filter(a => !dismissed.includes(a.id)).length === 0 ? (
              <div style={{ background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 10, padding: 40, textAlign: 'center', color: '#444', fontSize: 13 }}>
                {loading ? 'Analyzing patterns…' : 'No anomalies detected. Your activity looks normal.'}
              </div>
            ) : anomalies.filter(a => !dismissed.includes(a.id)).map(a => (
              <div key={a.id} style={{ background: '#111', border: `1px solid ${SEV_COLOR[a.severity]}33`, borderLeft: `3px solid ${SEV_COLOR[a.severity]}`, borderRadius: 10, padding: '20px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 3, background: SEV_COLOR[a.severity] + '22', color: SEV_COLOR[a.severity] }}>{a.severity}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#0d0d0d' }}>{a.type}</span>
                    </div>
                    <p style={{ fontSize: 13, color: '#888', margin: '0 0 10px', lineHeight: 1.5 }}>{a.description}</p>
                    <span style={{ fontSize: 11, color: '#555' }}>Detected: <span style={{ color: '#aaa' }}>{a.time}</span></span>
                  </div>
                  <button onClick={() => setDismissed(d => [...d, a.id])} style={{ padding: '6px 14px', background: 'transparent', border: '1px solid #333', borderRadius: 6, color: '#666', fontSize: 12, cursor: 'pointer', flexShrink: 0 }}>Dismiss</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DATA CONTROLS */}
        {tab === 'purge' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {purgeMsg && <div style={{ padding: '12px 20px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, color: '#15803d', fontSize: 13 }}>{purgeMsg}</div>}
            <div style={{ background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 10, padding: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#0d0d0d', marginBottom: 4 }}>Memory Categories</div>
              <div style={{ fontSize: 12, color: '#888', marginBottom: 20 }}>Your {totalMem} stored memories by category.</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {memories.map(m => (
                  <div key={m.category} onClick={() => { setPurgeCategory(m.category); setConfirmPurge(false); setPurgeMsg('') }}
                    style={{ padding: '10px 14px', borderRadius: 8, cursor: 'pointer', background: purgeCategory === m.category ? '#fee2e2' : '#f9f9f7', border: `1px solid ${purgeCategory === m.category ? '#fecaca' : '#e4e4e0'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#0d0d0d' }}>{CAT_LABELS[m.category] || m.category}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 80, height: 4, background: '#e4e4e0', borderRadius: 2 }}>
                        <div style={{ width: `${(m.count / maxMem) * 100}%`, height: '100%', background: '#dc2626', borderRadius: 2 }} />
                      </div>
                      <span style={{ fontSize: 11, color: '#888', fontFamily: 'monospace', width: 40, textAlign: 'right' }}>{m.count}</span>
                    </div>
                  </div>
                ))}
                <div onClick={() => { setPurgeCategory(''); setConfirmPurge(false); setPurgeMsg('') }}
                  style={{ padding: '10px 14px', borderRadius: 8, cursor: 'pointer', background: purgeCategory === '' && confirmPurge ? '#fee2e2' : '#f9f9f7', border: `1px solid ${purgeCategory === '' && confirmPurge ? '#fecaca' : '#e4e4e0'}` }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#dc2626' }}>Purge everything ({totalMem} memories)</span>
                </div>
              </div>
            </div>
            {(purgeCategory || totalMem > 0) && (
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 10, padding: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#dc2626', marginBottom: 8 }}>⚠ Confirm Purge</div>
                <p style={{ fontSize: 13, color: '#888', margin: '0 0 16px' }}>
                  {purgeCategory ? `Permanently delete all ${memories.find(m => m.category === purgeCategory)?.count || 0} ${CAT_LABELS[purgeCategory] || purgeCategory} memories. This cannot be undone.` : `Permanently delete all ${totalMem} memories. This cannot be undone.`}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#888', cursor: 'pointer' }}>
                    <input type="checkbox" checked={confirmPurge} onChange={e => setConfirmPurge(e.target.checked)} />
                    I understand this is permanent
                  </label>
                  <div style={{ flex: 1 }} />
                  <button onClick={doPurge} disabled={!confirmPurge || purging}
                    style={{ padding: '8px 16px', background: confirmPurge && !purging ? '#dc2626' : '#e4e4e0', border: 'none', borderRadius: 6, color: confirmPurge && !purging ? '#fff' : '#888', fontSize: 12, fontWeight: 600, cursor: confirmPurge && !purging ? 'pointer' : 'not-allowed' }}>
                    {purging ? 'Purging…' : 'Execute Purge'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TEAM */}
        {tab === 'team' && (
          <div>
            {!teamData.team ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480 }}>
                <div style={{ background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 10, padding: 28 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Create your team</div>
                  <div style={{ fontSize: 13, color: '#888', marginBottom: 20 }}>Name your workspace and invite collaborators.</div>
                  <input value={teamName} onChange={e => setTeamName(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') createTeam() }} placeholder="Team name…"
                    style={{ width: '100%', border: '1px solid #e4e4e0', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', marginBottom: 12, boxSizing: 'border-box', background: '#ffffff', color: '#0d0d0d' }} />
                  <button onClick={createTeam} disabled={creating || !teamName.trim()}
                    style={{ padding: '10px 20px', borderRadius: 8, background: '#22c55e', color: '#000', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer', opacity: creating || !teamName.trim() ? 0.5 : 1 }}>
                    {creating ? 'Creating…' : 'Create Team'}
                  </button>
                </div>
                <div style={{ background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 10, padding: 28 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Invite someone directly</div>
                  <div style={{ fontSize: 13, color: '#888', marginBottom: 16 }}>Auto-create a team and send an invite link.</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') sendInvite() }} placeholder="colleague@company.com"
                      style={{ flex: 1, border: '1px solid #e4e4e0', borderRadius: 8, padding: '10px 14px', fontSize: 13, outline: 'none', background: '#ffffff', color: '#0d0d0d' }} />
                    <button onClick={sendInvite} disabled={inviteStatus === 'sending'}
                      style={{ padding: '10px 20px', borderRadius: 8, background: inviteStatus === 'sent' ? '#10b981' : '#22c55e', color: '#000', border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}>
                      {inviteStatus === 'sending' ? '…' : inviteStatus === 'sent' ? 'Sent!' : 'Send Invite'}
                    </button>
                  </div>
                  {inviteStatus === 'error' && <div style={{ fontSize: 12, color: '#ef4444', marginTop: 8 }}>{inviteErr}</div>}
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
                  {[
                    { label: 'Team members', value: teamData.members.length.toString() },
                    { label: 'Total memories', value: teamData.members.reduce((s, m) => s + (m.memory_count || 0), 0).toLocaleString() },
                    { label: 'Workspace', value: teamData.team.name },
                    { label: 'Recent activity', value: teamActivity.length.toString() },
                  ].map(s => (
                    <div key={s.label} style={{ border: '1px solid #e4e4e0', borderRadius: 10, padding: '18px 20px', background: '#ffffff' }}>
                      <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.03em', margin: 0 }}>{s.value}</div>
                      <div style={{ fontSize: 11, fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#888', marginTop: 4 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 10, overflow: 'hidden' }}>
                  <div style={{ padding: '14px 20px', borderBottom: '1px solid #e4e4e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>Members</span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') sendInvite() }} placeholder="Invite by email…"
                        style={{ border: '1px solid #e4e4e0', borderRadius: 7, padding: '6px 12px', fontSize: 12, outline: 'none', width: 200, background: '#ffffff', color: '#0d0d0d' }} />
                      <button onClick={sendInvite} disabled={inviteStatus === 'sending'}
                        style={{ padding: '6px 14px', borderRadius: 7, fontSize: 12, fontWeight: 700, cursor: 'pointer', background: inviteStatus === 'sent' ? '#10b981' : '#22c55e', color: '#000', border: 'none' }}>
                        {inviteStatus === 'sending' ? '…' : inviteStatus === 'sent' ? 'Sent!' : 'Invite'}
                      </button>
                    </div>
                  </div>
                  {inviteStatus === 'error' && <div style={{ padding: '8px 20px', fontSize: 12, color: '#ef4444', background: 'rgba(239,68,68,0.06)' }}>{inviteErr}</div>}
                  {teamData.members.map((m, i) => (
                    <div key={m.id} style={{ padding: '14px 20px', borderBottom: i < teamData.members.length - 1 ? '1px solid #e4e4e0' : 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#f0f0ed', border: '1px solid #e4e4e0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
                        {m.email ? m.email[0].toUpperCase() : '?'}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {m.email || (m.user_id === userId ? 'You' : 'Team member')}
                          </span>
                          <span style={{ fontSize: 11, color: '#888', fontFamily: 'monospace' }}>{m.role}</span>
                        </div>
                        <span style={{ fontSize: 11, color: '#888' }}>{m.memory_count} memories · joined {m.joined_at ? teamTimeAgo(m.joined_at) : 'recently'}</span>
                      </div>
                    </div>
                  ))}
                  {teamData.pendingInvites.length > 0 && (
                    <>
                      <div style={{ padding: '10px 20px', background: '#f9f9f7', borderTop: '1px solid #e4e4e0', fontSize: 11, color: '#888', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Pending Invites</div>
                      {teamData.pendingInvites.map(p => (
                        <div key={p.id} style={{ padding: '14px 20px', borderTop: '1px solid #e4e4e0', display: 'flex', alignItems: 'center', gap: 14 }}>
                          <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#f0f0ed', border: '1px solid #e4e4e0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#888' }}>?</div>
                          <div>
                            <span style={{ fontSize: 13, color: '#666' }}>{p.email}</span>
                            <div style={{ fontSize: 11, color: '#f59e0b' }}>invite pending</div>
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* INTEGRATIONS — SIEM WEBHOOKS */}
        {tab === 'integrations' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {whMsg && <div style={{ padding: '12px 20px', background: whMsg.startsWith('✓') ? '#0a2a1a' : '#1a0a0a', border: `1px solid ${whMsg.startsWith('✓') ? '#1a4a2a' : '#3a1a1a'}`, borderRadius: 8, color: whMsg.startsWith('✓') ? '#4ade80' : '#f87171', fontSize: 13 }}>{whMsg}</div>}

            {/* Active webhooks */}
            {webhooks.length > 0 && (
              <div style={{ background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 10, overflow: 'hidden' }}>
                <div style={{ padding: '14px 20px', borderBottom: '1px solid #1a1a1a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#0d0d0d' }}>Active Webhooks</span>
                  <button onClick={testWebhooks} disabled={testing} style={{ padding: '5px 14px', background: '#f0f0ed', border: '1px solid #e4e4e0', borderRadius: 6, color: '#666', fontSize: 12, cursor: 'pointer' }}>
                    {testing ? 'Firing…' : '▶ Test All'}
                  </button>
                </div>
                {webhooks.map(wh => (
                  <div key={wh.id} style={{ padding: '14px 20px', borderBottom: '1px solid #141414', display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: wh.enabled ? '#059669' : '#555', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#0d0d0d' }}>{wh.name}</div>
                      <div style={{ fontSize: 11, color: '#888', marginTop: 2, fontFamily: 'monospace' }}>
                        <span style={{ color: '#666', marginRight: 10, background: '#f0f0ed', padding: '1px 6px', borderRadius: 3 }}>{wh.type.toUpperCase()}</span>
                        {wh.url.length > 50 ? wh.url.slice(0, 50) + '…' : wh.url}
                      </div>
                    </div>
                    <button onClick={() => deleteWebhook(wh.id)} style={{ padding: '5px 12px', background: 'transparent', border: '1px solid #3a1a1a', borderRadius: 6, color: '#dc2626', fontSize: 12, cursor: 'pointer' }}>Remove</button>
                  </div>
                ))}
              </div>
            )}

            {/* Add webhook form */}
            <div style={{ background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 10, padding: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#0d0d0d', marginBottom: 4 }}>Add SIEM Integration</div>
              <div style={{ fontSize: 12, color: '#555', marginBottom: 20 }}>High-risk events (score ≥ 70) are automatically forwarded to configured endpoints.</div>
              <form onSubmit={addWebhook} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <div style={{ fontSize: 11, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '.5px' }}>Name</div>
                    <input value={whForm.name} onChange={e => setWhForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. SOC Splunk" required
                      style={{ width: '100%', padding: '9px 12px', background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 6, color: '#0d0d0d', fontSize: 13, boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '.5px' }}>Type</div>
                    <select value={whForm.type} onChange={e => setWhForm(f => ({ ...f, type: e.target.value }))}
                      style={{ width: '100%', padding: '9px 12px', background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 6, color: '#0d0d0d', fontSize: 13 }}>
                      {WEBHOOK_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '.5px' }}>Webhook URL</div>
                  <input value={whForm.url} onChange={e => setWhForm(f => ({ ...f, url: e.target.value }))} placeholder="https://…" required type="url"
                    style={{ width: '100%', padding: '9px 12px', background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 6, color: '#0d0d0d', fontSize: 13, boxSizing: 'border-box' }} />
                  <div style={{ fontSize: 11, color: '#444', marginTop: 4 }}>{WEBHOOK_TYPES.find(t => t.value === whForm.type)?.hint}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '.5px' }}>Token / Secret <span style={{ color: '#333', fontWeight: 400 }}>(optional)</span></div>
                  <input value={whForm.secret} onChange={e => setWhForm(f => ({ ...f, secret: e.target.value }))} placeholder="API key, HEC token, or integration key"
                    style={{ width: '100%', padding: '9px 12px', background: '#ffffff', border: '1px solid #e4e4e0', borderRadius: 6, color: '#0d0d0d', fontSize: 13, boxSizing: 'border-box' }} />
                </div>
                <button type="submit" disabled={whSaving} style={{ padding: '10px 24px', background: '#dc2626', border: 'none', borderRadius: 6, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', width: 'fit-content' }}>
                  {whSaving ? 'Saving…' : 'Add Webhook'}
                </button>
              </form>
            </div>

            {/* Format reference */}
            <div style={{ background: '#f9f9f7', border: '1px solid #e4e4e0', borderRadius: 10, padding: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#888', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '.5px' }}>Payload Format Reference</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[
                  { type: 'Splunk HEC', fields: 'sourcetype: engram:audit · index: security · event.{action, risk_score, flags, ai_model, timestamp}' },
                  { type: 'Azure Sentinel', fields: 'TimeGenerated, Type: EngramAuditLog, action, risk_score, flags, ai_model, query_preview' },
                  { type: 'Slack', fields: 'Block Kit: header + 4-field section (action, risk, flags, model) + footer with dashboard link' },
                  { type: 'PagerDuty', fields: 'Events v2: routing_key from secret · event_action: trigger · severity: critical/high/medium' },
                ].map(r => (
                  <div key={r.type} style={{ padding: '12px 14px', background: '#f9f9f7', borderRadius: 6, border: '1px solid #e4e4e0' }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 4 }}>{r.type}</div>
                    <div style={{ fontSize: 11, color: '#888', lineHeight: 1.5, fontFamily: 'monospace' }}>{r.fields}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
