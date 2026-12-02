import Link from 'next/link'

export const metadata = { title: 'Privacy Policy — Crossagent.si' }

const BG = '#0a0a0a'
const TEXT = '#ffffff'
const MUTED = '#888888'
const SUBTLE = '#aaaaaa'
const BORDER = '#1e1e1e'
const MONO = '"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = 'system-ui,-apple-system,sans-serif'

export default function Privacy() {
  return (
    <div style={{ minHeight: '100vh', background: BG, color: TEXT, fontFamily: SANS }}>
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1e1e1e' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: '#fff', fontFamily: MONO, fontSize: 15, fontWeight: 500 }}>
            <span style={{ color: '#22c55e', fontSize: 16 }}>◈</span>
            crossagent.si
          </Link>
          <Link href="/" style={{ fontSize: 13, color: SUBTLE, textDecoration: 'none' }}>← Back</Link>
        </div>
      </nav>

      <main style={{ maxWidth: 680, margin: '0 auto', padding: '64px 32px 96px' }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: MUTED, marginBottom: 12, fontFamily: MONO }}>Legal</p>
        <h1 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.025em', marginBottom: 8, lineHeight: 1.15, color: TEXT }}>Privacy Policy</h1>
        <p style={{ fontSize: 14, color: MUTED, marginBottom: 56 }}>Last updated: November 29, 2026</p>

        {[
          {
            title: 'What Crossagent.si is',
            body: `Crossagent.si is a behavioral firewall for AI agents. Engram is the security layer inside CrossAgent that monitors, audits, and protects AI agent memory and behavior in real time.\n\nThe Service processes AI agent interactions — messages sent to and from your agents — in order to detect prompt injection, context poisoning, behavioral drift, and other threats. This means content you pass through our API is processed by our systems. This policy explains exactly what we store, what we don't, and how long we keep it.`,
          },
          {
            title: 'What we collect',
            body: `When you use CrossAgent, we collect:\n\n• Your user ID (a Clerk account ID or an eng_ API key identifier) on authenticated requests\n• The content of memory store and memory search requests (the text you submit for storage or retrieval)\n• Audit log events: action type, risk score, flags triggered, timestamp, and agent ID — attached to your user ID\n• Scanner requests: the text submitted to POST /memory/scan, the resulting risk score and flags. Scanner requests from unauthenticated users are logged without a user ID.\n• SDK initialization events: SDK version, Node.js version, and platform (e.g. darwin, linux). No user ID, no API key, no message content.\n\nWe do not collect: your real name (unless you provide it), payment information (handled entirely by Stripe), the full content of AI model responses unless you explicitly store them via the memory API, or any data from integrations that bypass our servers.`,
          },
          {
            title: 'Memory storage',
            body: `When you use the memory store API (POST /memory/store), the content you submit is stored in our Supabase database (PostgreSQL + pgvector). This content is:\n\n• Encrypted at rest using AES-256 (Supabase Vault)\n• Scoped to your user ID — no other user can access your memories\n• Retained indefinitely until you delete them\n• Exportable at any time as JSON via GET /memory/list\n• Permanently deletable via DELETE /security/purge (no soft deletes, no recovery)\n\nMemory content is used only to provide the Service to you — to return relevant context in future searches and to power the behavioral audit features. We do not use your memory content to train models or sell to third parties.`,
          },
          {
            title: 'Audit log',
            body: `Every memory API call is logged to an append-only audit log. Each record contains: action type, risk score (0–100), flags triggered, timestamp, your user ID, and optionally an agent ID you provide. This log is the foundation of the behavioral drift detection and forensics features.\n\nAudit log retention is 90 days by default on Free and Pro plans. Enterprise plans can configure custom retention (30 days to 7 years). You can request deletion of your audit log by emailing privacy@crossagent.si.`,
          },
          {
            title: 'SDK telemetry',
            body: `The CrossAgent SDK (@tanmaysangam018/crossagent) sends one anonymous ping when first initialized: SDK version, Node.js version, and platform. No API key, no user ID, no message content is included. This helps us understand which environments the SDK is running in.\n\nYou can disable this by passing telemetry: false to the constructor:\nnew Crossagent({ apiKey: 'eng_...', telemetry: false })`,
          },
          {
            title: 'Third-party services',
            body: `We use:\n• Vercel — backend hosting and edge compute (data processed in US-East-1 by default; EU region available on Enterprise)\n• Supabase — database and vector storage (US region by default; EU region available on Enterprise)\n• Clerk — authentication for the web dashboard (governed by Clerk's privacy policy)\n• Stripe — payment processing (we never see your card details)\n• Resend — transactional email (weekly digest, alerts)`,
          },
          {
            title: 'Data retention and deletion',
            body: `Memory data: stored until you delete it. Use DELETE /security/purge to remove all memories immediately and permanently.\n\nAudit log: 90-day rolling retention by default.\n\nTo delete your entire account and all associated data, email privacy@crossagent.si with your user ID or the email associated with your Clerk account. We will process deletion within 30 days.`,
          },
          {
            title: 'Contact',
            body: `Privacy questions or deletion requests: privacy@crossagent.si\nSecurity issues: security@crossagentsi.com\nGeneral: support@crossagent.si`,
          },
        ].map(({ title, body }) => (
          <section key={title} style={{ marginBottom: 44, paddingBottom: 44, borderBottom: `1px solid ${BORDER}` }}>
            <h2 style={{ fontSize: 18, fontWeight: 650, marginBottom: 12, color: TEXT, letterSpacing: '-0.01em' }}>{title}</h2>
            <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.8, whiteSpace: 'pre-line' }}>{body}</p>
          </section>
        ))}
      </main>

      <footer style={{ borderTop: `1px solid ${BORDER}`, padding: '24px 32px', background: BG }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: MUTED }}>
          <div style={{ fontFamily: MONO }}>© 2026 crossagent.si</div>
          <Link href="/" style={{ color: MUTED, textDecoration: 'none' }}>Home</Link>
        </div>
      </footer>
    </div>
  )
}
