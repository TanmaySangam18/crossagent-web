import Link from 'next/link'

export const metadata = { title: 'Privacy Policy — Crossagent.si' }

const BG = '#0a0a0a'
const TEXT = '#ffffff'
const MUTED = '#888888'
const SUBTLE = '#aaaaaa'
const BORDER = '#1e1e1e'
const ACCENT = '#22c55e'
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
        <p style={{ fontSize: 14, color: MUTED, marginBottom: 56 }}>Last updated: October 4, 2026</p>

        {[
          {
            title: 'What Crossagent.si is',
            body: `Crossagent.si is a Chrome extension and optional web dashboard that lets you route messages between AI assistants (Claude, ChatGPT, Gemini, and others) from inside their native chat interfaces. Native routing sends your messages directly to the target AI's website tab using your own logged-in account — no API key, no token limits, no data passing through our servers.`,
          },
          {
            title: 'What we collect',
            body: `When you download or install Crossagent, we log:\n• A download event (timestamp, browser user-agent) when you click the download button\n• An install event (timestamp, extension version, your random user ID) when the extension is first installed\n\nWhen you use the optional Railway backend (API routing, memory storage), we additionally store:\n• Your user ID (a random string you generate or your Clerk account ID)\n• Messages routed through the API and the AI responses to those messages\n• Timestamps of interactions\n\nWe do not collect: your real name, payment info (handled entirely by Stripe), browsing history outside of AI chat pages, or any data from native-routing sessions (those bypass our servers entirely).`,
          },
          {
            title: 'Native routing — zero data collection',
            body: `When you use native routing (the default — @claude in ChatGPT, for example), your message goes directly from your browser to the target AI's website tab. No data touches our servers. The only data stored locally is your panel history in chrome.storage.local, which you can wipe at any time by pressing ✕ in the panel.`,
          },
          {
            title: 'Memory storage (Engram)',
            body: `With your user ID configured, the extension stores a semantic summary of each API-routed conversation in our Railway database (PostgreSQL + pgvector). These summaries are used to provide context in future conversations. You can view and delete individual memories from the Memory tab in the extension panel or from the web dashboard at crossagent.si/memories.`,
          },
          {
            title: 'Third-party services',
            body: `We use:\n• Railway — backend hosting (messages stored in their PostgreSQL infrastructure)\n• Clerk — authentication for the web dashboard (governed by Clerk's privacy policy)\n• Stripe — payment processing (we never see your card details)\n• Groq — API-based AI responses when native routing is unavailable\n• Anthropic and Google — Claude and Gemini API responses`,
          },
          {
            title: 'Data retention and deletion',
            body: `You can delete individual memories at any time from the Memory tab or dashboard. To delete your entire account and all associated data, DM us on X (Twitter) @tanmaysangam018 with your user ID. We will process deletion within 30 days.`,
          },
          {
            title: 'Contact',
            body: `Questions about this policy: reach out on X (Twitter) @tanmaysangam018`,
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
