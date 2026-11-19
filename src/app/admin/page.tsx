'use client'
import { useState, useEffect, useCallback } from 'react'

const BACKEND = 'https://backend-wine-phi-85.vercel.app'
const NPM_PKG = '@tanmaysangam018/crossagent'

const BG     = '#060608'
const SURF   = '#0e0e12'
const BORDER = '#1a1a22'
const GREEN  = '#22c55e'
const MUTED  = '#555566'
const MUTED2 = '#888899'
const MONO   = '"JetBrains Mono", ui-monospace, monospace'
const SANS   = 'system-ui, -apple-system, sans-serif'

type Stats = {
  generated_at: string
  users: { dau: number; wau: number; mau: number }
  api_calls: { by_action_7d: { action: string; calls: number; unique_users: number }[]; total_7d: number }
  top_users_7d: { user_id: string; calls: number; last_seen: string; actions: string[] }[]
  scanner: { total_scans_30d: number; unique_scanners_30d: number }
  memories: { total_all_time: number; by_category_30d: Record<string, number> }
  hourly_volume_24h: { hour: string; calls: number }[]
}

type NpmDownloads = { downloads: number; start: string; end: string; package: string }

function StatCard({ label, value, sub, color }: { label: string; value: string | number; sub?: string; color?: string }) {
  return (
    <div style={{ background: SURF, border: `1px solid ${BORDER}`, borderRadius: 10, padding: '20px 24px' }}>
      <div style={{ fontFamily: MONO, fontSize: 10, color: MUTED, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
      <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 700, color: color || '#fff', letterSpacing: '-.02em' }}>{value}</div>
      {sub && <div style={{ fontFamily: MONO, fontSize: 11, color: MUTED2, marginTop: 4 }}>{sub}</div>}
    </div>
  )
}

export default function AdminDashboard() {
  const [secret, setSecret] = useState('')
  const [authed, setAuthed] = useState(false)
  const [stats, setStats] = useState<Stats | null>(null)
  const [npm, setNpm] = useState<{ week: number; month: number; total: number } | null>(null)
  const [clerkUsers, setClerkUsers] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchNpm = useCallback(async () => {
    try {
      const [week, month, all] = await Promise.all([
        fetch(`https://api.npmjs.org/downloads/point/last-week/${NPM_PKG}`).then(r => r.json()),
        fetch(`https://api.npmjs.org/downloads/point/last-month/${NPM_PKG}`).then(r => r.json()),
        fetch(`https://api.npmjs.org/downloads/point/2024-01-01:${new Date().toISOString().slice(0,10)}/${NPM_PKG}`).then(r => r.json()),
      ])
      setNpm({ week: week.downloads ?? 0, month: month.downloads ?? 0, total: all.downloads ?? 0 })
    } catch { setNpm({ week: 0, month: 0, total: 0 }) }
  }, [])

  const fetchStats = useCallback(async (s: string) => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${BACKEND}/admin/stats`, { headers: { 'x-admin-secret': s } })
      if (res.status === 401) { setError('Invalid secret'); setLoading(false); return }
      const data = await res.json()
      if (data.error) { setError(`Backend error: ${data.error}`); setLoading(false); return }
      setStats(data)
      setAuthed(true)
      fetchNpm()
    } catch (e: any) {
      setError(e.message)
    }
    setLoading(false)
  }, [fetchNpm])

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', background: BG, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO }}>
        <div style={{ width: 360, background: SURF, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 32 }}>
          <div style={{ color: GREEN, fontSize: 13, marginBottom: 4 }}>crossagent.si</div>
          <div style={{ color: '#fff', fontSize: 18, fontWeight: 700, marginBottom: 24 }}>Admin Dashboard</div>
          <input
            type="password"
            placeholder="admin secret"
            value={secret}
            onChange={e => setSecret(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetchStats(secret)}
            style={{ width: '100%', background: BG, border: `1px solid ${BORDER}`, borderRadius: 6, padding: '10px 12px', color: '#fff', fontFamily: MONO, fontSize: 13, outline: 'none', boxSizing: 'border-box' }}
          />
          {error && <div style={{ color: '#f87171', fontSize: 12, marginTop: 8 }}>{error}</div>}
          <button
            onClick={() => fetchStats(secret)}
            disabled={loading}
            style={{ marginTop: 16, width: '100%', background: GREEN, color: '#000', border: 'none', borderRadius: 6, padding: '10px 0', fontFamily: MONO, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
          >
            {loading ? 'loading…' : '→ enter'}
          </button>
        </div>
      </div>
    )
  }

  const maxHourly = Math.max(...(stats?.hourly_volume_24h.map(h => h.calls) ?? [1]), 1)

  return (
    <div style={{ minHeight: '100vh', background: BG, color: '#fff', fontFamily: SANS }}>
      {/* Nav */}
      <div style={{ background: 'rgba(6,6,8,.95)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${BORDER}`, padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ fontFamily: MONO, fontSize: 14, color: GREEN }}>crossagent<span style={{ color: MUTED2 }}>.si</span> <span style={{ color: MUTED, fontSize: 11 }}>/ admin</span></div>
        <div style={{ fontFamily: MONO, fontSize: 11, color: MUTED }}>last updated {stats ? new Date(stats.generated_at).toLocaleTimeString() : '—'}</div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px' }}>

        {/* npm downloads */}
        <div style={{ marginBottom: 12, fontFamily: MONO, fontSize: 10, color: MUTED, letterSpacing: '.1em', textTransform: 'uppercase' }}>npm · @tanmaysangam018/crossagent</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 40 }}>
          <StatCard label="downloads this week" value={npm?.week ?? '…'} sub="last 7 days" color={GREEN} />
          <StatCard label="downloads this month" value={npm?.month ?? '…'} sub="last 30 days" />
          <StatCard label="all-time downloads" value={npm?.total ?? '…'} sub="since launch" />
        </div>

        {/* Users */}
        <div style={{ marginBottom: 12, fontFamily: MONO, fontSize: 10, color: MUTED, letterSpacing: '.1em', textTransform: 'uppercase' }}>active users</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 40 }}>
          <StatCard label="DAU" value={stats?.users.dau ?? 0} sub="unique users · last 24h" color={GREEN} />
          <StatCard label="WAU" value={stats?.users.wau ?? 0} sub="unique users · last 7 days" />
          <StatCard label="MAU" value={stats?.users.mau ?? 0} sub="unique users · last 30 days" />
        </div>

        {/* API calls + Scanner */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 40 }}>
          <div style={{ background: SURF, border: `1px solid ${BORDER}`, borderRadius: 10, padding: '20px 24px' }}>
            <div style={{ fontFamily: MONO, fontSize: 10, color: MUTED, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 16 }}>API calls by action · last 7 days</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 16 }}>{stats?.api_calls.total_7d.toLocaleString()}<span style={{ fontSize: 12, color: MUTED2, marginLeft: 8 }}>total</span></div>
            {stats?.api_calls.by_action_7d.map(a => (
              <div key={a.action} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: a.action === 'scan' ? '#f59e0b' : a.action === 'store' ? GREEN : a.action === 'ask' ? '#818cf8' : '#38bdf8' }} />
                  <span style={{ fontFamily: MONO, fontSize: 12, color: MUTED2 }}>{a.action}</span>
                </div>
                <div style={{ display: 'flex', gap: 16 }}>
                  <span style={{ fontFamily: MONO, fontSize: 12, color: '#fff' }}>{a.calls.toLocaleString()}</span>
                  <span style={{ fontFamily: MONO, fontSize: 11, color: MUTED }}>{a.unique_users}u</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <StatCard label="injection scans · 30d" value={stats?.scanner.total_scans_30d ?? 0} sub={`${stats?.scanner.unique_scanners_30d ?? 0} unique scanners`} color="#f59e0b" />
            <StatCard label="memories stored · all time" value={(stats?.memories.total_all_time ?? 0).toLocaleString()} sub="across all users" />
          </div>
        </div>

        {/* Hourly chart */}
        <div style={{ background: SURF, border: `1px solid ${BORDER}`, borderRadius: 10, padding: '20px 24px', marginBottom: 40 }}>
          <div style={{ fontFamily: MONO, fontSize: 10, color: MUTED, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 20 }}>traffic · last 24 hours</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 80 }}>
            {stats?.hourly_volume_24h.length ? stats.hourly_volume_24h.map((h, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div title={`${h.calls} calls at ${new Date(h.hour).toLocaleTimeString([], { hour: '2-digit' })}`}
                  style={{ width: '100%', background: `rgba(34,197,94,${0.15 + (h.calls / maxHourly) * 0.85})`, borderRadius: 2, height: `${Math.max(4, (h.calls / maxHourly) * 72)}px`, transition: 'height .3s' }} />
              </div>
            )) : <div style={{ color: MUTED, fontFamily: MONO, fontSize: 12 }}>no traffic yet</div>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: MONO, fontSize: 10, color: MUTED }}>
            <span>24h ago</span><span>now</span>
          </div>
        </div>

        {/* Top users */}
        <div style={{ background: SURF, border: `1px solid ${BORDER}`, borderRadius: 10, padding: '20px 24px', marginBottom: 40 }}>
          <div style={{ fontFamily: MONO, fontSize: 10, color: MUTED, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 16 }}>top users · last 7 days</div>
          {stats?.top_users_7d.length ? (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${BORDER}` }}>
                  {['user id', 'calls', 'last seen', 'actions used'].map(h => (
                    <th key={h} style={{ fontFamily: MONO, fontSize: 10, color: MUTED, letterSpacing: '.06em', textTransform: 'uppercase', textAlign: 'left', padding: '0 0 10px' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stats.top_users_7d.map((u, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${BORDER}` }}>
                    <td style={{ fontFamily: MONO, fontSize: 12, color: '#fff', padding: '10px 0' }}>{u.user_id}</td>
                    <td style={{ fontFamily: MONO, fontSize: 12, color: GREEN, padding: '10px 0' }}>{u.calls}</td>
                    <td style={{ fontFamily: MONO, fontSize: 11, color: MUTED2, padding: '10px 0' }}>{new Date(u.last_seen).toLocaleDateString()}</td>
                    <td style={{ fontFamily: MONO, fontSize: 11, color: MUTED2, padding: '10px 0' }}>{u.actions.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <div style={{ fontFamily: MONO, fontSize: 12, color: MUTED }}>no activity yet</div>}
        </div>

        {/* Memory categories */}
        <div style={{ background: SURF, border: `1px solid ${BORDER}`, borderRadius: 10, padding: '20px 24px' }}>
          <div style={{ fontFamily: MONO, fontSize: 10, color: MUTED, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 16 }}>memories by category · last 30 days</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {Object.entries(stats?.memories.by_category_30d ?? {}).sort((a,b) => b[1]-a[1]).map(([cat, count]) => (
              <div key={cat} style={{ background: BG, border: `1px solid ${BORDER}`, borderRadius: 6, padding: '6px 12px', fontFamily: MONO, fontSize: 12 }}>
                <span style={{ color: MUTED2 }}>{cat}</span>
                <span style={{ color: GREEN, marginLeft: 8 }}>{count}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
