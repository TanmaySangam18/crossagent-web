import MarketingLayout from '@/components/MarketingLayout'

export const metadata = { title: 'Privacy Policy — CrossAgent' }

const clauses = [
  { title: 'What CrossAgent is', body: `CrossAgent is a behavioral firewall for AI agents. The Service processes AI agent interactions — messages sent to and from your agents — to detect prompt injection, context poisoning, and behavioral drift. This policy explains what we store, what we don't, and how long we keep it.` },
  { title: 'What we collect', body: `• Your user ID on authenticated requests\n• Content of memory store and search requests (text you submit for storage or retrieval)\n• Audit log events: action type, risk score, flags, timestamp, agent ID\n• Scanner requests: text submitted, risk score, flags (unauthenticated scans are logged without a user ID)\n• SDK init events: SDK version, Node.js version, platform — no user ID, no message content\n\nWe do not collect: your real name (unless provided), payment info (Stripe handles it), or AI model responses unless you explicitly store them.` },
  { title: 'Memory storage', body: `Content stored via the memory API is encrypted at rest (AES-256), scoped to your user ID, retained indefinitely until deleted, and exportable as JSON. We do not use your memory content to train models or sell to third parties.` },
  { title: 'Audit log', body: `Every memory API call is logged: action type, risk score (0–100), flags, timestamp, user ID, agent ID. 90-day rolling retention by default. Enterprise: 30d–7yr configurable. Delete by emailing sangam.d@northeastern.edu.` },
  { title: 'SDK telemetry', body: `The SDK sends one anonymous ping when first initialized: SDK version, Node.js version, platform. No API key, no user ID, no message content. Disable with: new Crossagent({ apiKey: 'eng_...', telemetry: false })` },
  { title: 'Third-party services', body: `Vercel (hosting), Supabase (database), Clerk (auth), Stripe (payments), Resend (email). Data processed in US-East-1 by default. EU region available on Enterprise.` },
  { title: 'Data deletion', body: `Memory: DELETE /security/purge removes all memories immediately and permanently. Full account deletion: email sangam.d@northeastern.edu with your user ID. Processed within 30 days.` },
  { title: 'Contact', body: `Privacy / deletion: sangam.d@northeastern.edu\nSecurity: sangam.d@northeastern.edu\nSupport: sangam.d@northeastern.edu` },
]

export default function Privacy() {
  return (
    <MarketingLayout>
      <section style={{ padding: '80px 0' }}>
        <div className="w prose">
          <div className="eyebrow">Legal</div>
          <h1 style={{ fontSize: 40, fontWeight: 500, letterSpacing: '-0.03em', marginBottom: 8, lineHeight: 1.1 }}>Privacy Policy</h1>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)', marginBottom: 56 }}>Last updated: November 29, 2026</p>
          {clauses.map(({ title, body }) => (
            <div key={title} style={{ marginBottom: 40, paddingBottom: 40, borderBottom: '1px solid var(--border)' }}>
              <h2 style={{ fontSize: 17, fontWeight: 500, marginBottom: 10 }}>{title}</h2>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{body}</p>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  )
}
