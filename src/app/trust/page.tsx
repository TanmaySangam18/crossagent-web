import Link from 'next/link'

const MONO = '"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = 'system-ui,-apple-system,sans-serif'

const sections = [
  {
    id: 'encryption',
    label: 'Encryption',
    color: '#22c55e',
    items: [
      { title: 'At rest', detail: 'All memory data encrypted with AES-256 via Supabase Vault. API keys stored as SHA-256 hashes — never in plaintext.' },
      { title: 'In transit', detail: 'TLS 1.3 enforced on all endpoints. HSTS enabled. No HTTP fallback.' },
      { title: 'API keys', detail: 'eng_ keys are SHA-256 hashed before storage. Plaintext is never logged.' },
    ],
  },
  {
    id: 'access',
    label: 'Access Control',
    color: '#3b82f6',
    items: [
      { title: 'Authentication', detail: 'Three auth layers: Clerk JWT (web app), eng_ API keys (extension + MCP), ca_live_ keys (public API). Every request is tied to a verified user ID.' },
      { title: 'Data isolation', detail: 'All Supabase queries are scoped by user_id at the ORM level. Cross-user data access is architecturally impossible.' },
      { title: 'Admin access', detail: 'Admin dashboard requires a separate admin secret. No shared credentials. Admin actions are audit-logged.' },
    ],
  },
  {
    id: 'audit',
    label: 'Audit & Monitoring',
    color: '#f59e0b',
    items: [
      { title: 'Audit log', detail: 'Every memory API call is logged to PostgreSQL with risk score, flags, timestamp, and event ID. Tamper-evident — logs are append-only.' },
      { title: 'Risk scoring', detail: 'Each event is scored 0–100 based on action type, query content, time-of-day, and sensitive keyword presence. Events ≥70 trigger webhook alerts.' },
      { title: 'Anomaly detection', detail: 'Real-time detection of: volume spikes, rapid AI switching, sensitive topic surges, off-hours access, and bulk read patterns.' },
      { title: 'Agent Integrity Score', detail: 'Continuous 0–100 behavioral consistency score per agent. Computed from 90-day rolling baseline vs. recent 30-day window. Drift onset date and sessions affected included in every report.' },
    ],
  },
  {
    id: 'retention',
    label: 'Data Retention',
    color: '#a78bfa',
    items: [
      { title: 'Memory data', detail: 'Stored indefinitely until you delete it. You own your memories. Full export available at /memories as JSON at any time.' },
      { title: 'Audit log', detail: '90-day rolling retention by default. Enterprise plans can configure custom retention (30d–7yr) to meet compliance requirements.' },
      { title: 'Right to delete', detail: 'DELETE /security/purge removes all memories from Supabase immediately and permanently. No soft deletes. No recovery.' },
    ],
  },
  {
    id: 'residency',
    label: 'Data Residency',
    color: '#06b6d4',
    items: [
      { title: 'Default (US)', detail: 'All data stored in US-East-1 (Vercel iad1 + Supabase US). Compute runs in Washington D.C. (Vercel serverless).' },
      { title: 'EU (Enterprise)', detail: 'EU region available on Enterprise plans: Vercel fra1 (Frankfurt) + Supabase EU. Customer data never leaves the EU region. Kennismigrant and GDPR-compliant deployment.' },
      { title: 'GDPR', detail: 'Data Processing Agreement (DPA) available on request for Enterprise customers. security@crossagentsi.com.' },
    ],
  },
  {
    id: 'sla',
    label: 'SLA & Uptime',
    color: '#ef4444',
    items: [
      { title: 'Free & Pro', detail: 'Best-effort uptime. No formal SLA. Incidents communicated via status page.' },
      { title: 'Team', detail: '99.5% monthly uptime. Email support within 48h.' },
      { title: 'Enterprise', detail: '99.9% monthly uptime SLA. <200ms p95 response time on scanner and memory API. 24h incident response. Dedicated Slack support channel. Credits issued for SLA breaches.' },
    ],
  },
  {
    id: 'compliance',
    label: 'Compliance',
    color: '#22c55e',
    items: [
      { title: 'SOC2 Type II', detail: 'In progress. Target: Q2 2027. Interim security questionnaire available on request for Enterprise evaluations.' },
      { title: 'License', detail: 'Core scanner logic (scanner.ts) is Business Source License 1.1 (BSL) — cannot be used as competing hosted SaaS without written permission. Converts to MIT on 2030-01-01.' },
      { title: 'Vulnerability disclosure', detail: 'Report security issues to security@crossagentsi.com. We acknowledge within 24h and patch critical issues within 72h.' },
    ],
  },
]

export default function Trust() {
  return (
    <div style={{ minHeight: '100vh', background: '#060608', color: '#dde4f0', fontFamily: SANS }}>

      {/* NAV */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(6,6,8,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: '#fff', fontFamily: MONO, fontSize: 14, fontWeight: 700 }}>
            <span style={{ color: '#22c55e' }}>◈</span> crossagent.si
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Link href="/pricing" style={{ color: '#888', textDecoration: 'none', fontSize: 13 }}>Pricing</Link>
            <Link href="/docs" style={{ color: '#888', textDecoration: 'none', fontSize: 13 }}>Docs</Link>
            <Link href="/demo" style={{ color: '#888', textDecoration: 'none', fontSize: 13 }}>Demo</Link>
            <a href="mailto:security@crossagentsi.com?subject=Engram Enterprise Security Review" style={{ background: '#22c55e', color: '#000', padding: '7px 16px', borderRadius: 6, fontSize: 13, fontWeight: 700, textDecoration: 'none', fontFamily: MONO }}>Contact Enterprise →</a>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '80px 24px' }}>

        {/* HEADER */}
        <div style={{ marginBottom: 64 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 14px', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 999, marginBottom: 24, fontFamily: MONO, fontSize: 11, color: '#22c55e', letterSpacing: '0.08em' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
            security posture · last updated Nov 25 2026
          </div>
          <h1 style={{ fontFamily: MONO, fontSize: 'clamp(32px,5vw,52px)', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 16, color: '#fff' }}>
            Trust & Security
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(221,228,240,0.6)', lineHeight: 1.7, maxWidth: 600 }}>
            Engram sits inside your AI workflows and sees everything your agents process. This page describes exactly how we protect that data, who can access it, and what happens if something goes wrong.
          </p>
        </div>

        {/* QUICK BADGES */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 64 }}>
          {[
            ['AES-256 at rest', '#22c55e'],
            ['TLS 1.3 in transit', '#22c55e'],
            ['SOC2 in progress', '#f59e0b'],
            ['EU residency available', '#3b82f6'],
            ['99.9% SLA (Enterprise)', '#a78bfa'],
            ['BSL 1.1 licensed', '#ef4444'],
          ].map(([label, color]) => (
            <div key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 14px', border: `1px solid ${color}30`, borderRadius: 6, fontFamily: MONO, fontSize: 11, color, background: `${color}08` }}>
              <span style={{ fontSize: 8 }}>●</span> {label}
            </div>
          ))}
        </div>

        {/* SECTIONS */}
        {sections.map((section) => (
          <div key={section.id} style={{ marginBottom: 56 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ width: 3, height: 20, background: section.color, borderRadius: 2, flexShrink: 0 }} />
              <h2 style={{ fontFamily: MONO, fontSize: 16, fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '-0.02em' }}>{section.label}</h2>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {section.items.map((item) => (
                <div key={item.title} style={{ background: '#0d0d12', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, padding: '16px 20px', display: 'grid', gridTemplateColumns: '160px 1fr', gap: 20, alignItems: 'start' }}>
                  <div style={{ fontFamily: MONO, fontSize: 12, color: section.color, fontWeight: 600, paddingTop: 1 }}>{item.title}</div>
                  <div style={{ fontSize: 14, color: 'rgba(221,228,240,0.65)', lineHeight: 1.65 }}>{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* CONTACT */}
        <div style={{ background: '#0d0d12', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 12, padding: '32px', marginTop: 32 }}>
          <div style={{ fontFamily: MONO, fontSize: 11, color: '#f59e0b', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Enterprise evaluation</div>
          <h3 style={{ fontFamily: MONO, fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 10, letterSpacing: '-0.03em' }}>Need a security questionnaire?</h3>
          <p style={{ fontSize: 14, color: 'rgba(221,228,240,0.6)', lineHeight: 1.65, marginBottom: 20 }}>
            Enterprise evaluations receive a full security questionnaire response, architecture diagram, and interim SOC2 readiness report. Typical turnaround: 48h.
          </p>
          <a href="mailto:security@crossagentsi.com?subject=Engram Enterprise Security Review" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#f59e0b', color: '#000', padding: '11px 22px', borderRadius: 7, fontFamily: MONO, fontSize: 13, fontWeight: 700, textDecoration: 'none' }}>
            Request security review →
          </a>
        </div>

      </div>
    </div>
  )
}
