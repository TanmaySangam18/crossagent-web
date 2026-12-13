import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

export const metadata = { title: 'Trust & Security — CrossAgent' }

const sections = [
  {
    id: 'encryption',
    label: 'Encryption',
    items: [
      { title: 'At rest', detail: 'All memory data encrypted with AES-256 via Supabase Vault. API keys stored as SHA-256 hashes — never in plaintext.' },
      { title: 'In transit', detail: 'TLS 1.3 enforced on all endpoints. HSTS enabled. No HTTP fallback.' },
      { title: 'API keys', detail: 'eng_ keys are SHA-256 hashed before storage. Plaintext is never logged.' },
    ],
  },
  {
    id: 'access',
    label: 'Access Control',
    items: [
      { title: 'Authentication', detail: 'Three auth layers: Clerk JWT (web app), eng_ API keys (extension + MCP), ca_live_ keys (public API). Every request is tied to a verified user ID.' },
      { title: 'Data isolation', detail: 'All Supabase queries are scoped by user_id at the ORM level. Cross-user data access is architecturally impossible.' },
      { title: 'Admin access', detail: 'Admin dashboard requires a separate admin secret. No shared credentials. Admin actions are audit-logged.' },
    ],
  },
  {
    id: 'audit',
    label: 'Audit & Monitoring',
    items: [
      { title: 'Audit log', detail: 'Every memory API call is logged to PostgreSQL with risk score, flags, timestamp, and event ID. Tamper-evident — logs are append-only.' },
      { title: 'Risk scoring', detail: 'Each event is scored 0–100 based on action type, query content, time-of-day, and sensitive keyword presence. Events ≥70 trigger webhook alerts.' },
      { title: 'Anomaly detection', detail: 'Real-time detection of: volume spikes, rapid AI switching, sensitive topic surges, off-hours access, and bulk read patterns.' },
    ],
  },
  {
    id: 'retention',
    label: 'Data Retention',
    items: [
      { title: 'Memory data', detail: 'Stored indefinitely until you delete it. You own your memories. Full export available at /memories as JSON at any time.' },
      { title: 'Audit log', detail: '90-day rolling retention by default. Enterprise plans can configure custom retention (30d–7yr) to meet compliance requirements.' },
      { title: 'Right to delete', detail: 'DELETE /security/purge removes all memories from Supabase immediately and permanently. No soft deletes. No recovery.' },
    ],
  },
  {
    id: 'compliance',
    label: 'Compliance',
    items: [
      { title: 'SOC 2 Type II', detail: 'In progress. Target: Q2 2027. Interim security questionnaire available on request for Enterprise evaluations.' },
      { title: 'License', detail: 'Core scanner logic (scanner.ts) is Business Source License 1.1 (BSL) — cannot be used as competing hosted SaaS without written permission. Converts to MIT on 2030-01-01.' },
      { title: 'Vulnerability disclosure', detail: 'Report security issues to security@crossagentsi.com. We acknowledge within 24h and patch critical issues within 72h.' },
    ],
  },
]

export default function Trust() {
  return (
    <MarketingLayout>

      <section style={{ padding: '100px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div className="badge">
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--muted)', display: 'inline-block' }} />
            Security posture · last updated Nov 25, 2026
          </div>
          <h1 className="h1">Trust &amp; Security</h1>
          <p className="lead">
            Engram sits inside your AI workflows and sees everything your agents process. This page describes exactly how we protect that data, who can access it, and what happens if something goes wrong.
          </p>
        </div>
      </section>

      <section className="sect">
        <div className="w">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 64 }}>
            {['AES-256 at rest', 'TLS 1.3 in transit', 'SOC 2 in progress', 'EU residency available', '99.9% SLA (Enterprise)', 'BSL 1.1 licensed'].map(label => (
              <span key={label} className="badge" style={{ marginBottom: 0 }}>{label}</span>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
            {sections.map(section => (
              <div key={section.id}>
                <h2 style={{ fontSize: 18, fontWeight: 500, letterSpacing: '-0.02em', marginBottom: 20, color: 'var(--muted)' }}>{section.label}</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'var(--border)' }}>
                  {section.items.map(item => (
                    <div key={item.title} style={{ background: 'var(--bg)', padding: '20px 24px', display: 'grid', gridTemplateColumns: '180px 1fr', gap: 24, alignItems: 'start' }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)', fontWeight: 500, paddingTop: 2 }}>{item.title}</div>
                      <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: 56 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Enterprise evaluation</div>
            <h3 style={{ fontSize: 20, fontWeight: 500, letterSpacing: '-0.02em', marginBottom: 10 }}>Need a security questionnaire?</h3>
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 24 }}>
              Enterprise evaluations receive a full security questionnaire response, architecture diagram, and interim SOC 2 readiness report. Typical turnaround: 48h.
            </p>
            <a href="mailto:security@crossagentsi.com?subject=Engram Enterprise Security Review" className="btn btn-primary btn-sm">
              Request security review →
            </a>
          </div>
        </div>
      </section>

    </MarketingLayout>
  )
}
