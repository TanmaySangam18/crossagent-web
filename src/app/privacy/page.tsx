import Link from 'next/link'

export const metadata = { title: 'Privacy Policy — Crossagent.si' }

export default function Privacy() {
  return (
    <div style={{ minHeight: '100vh', background: '#09090b', color: '#f4f4f5', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      <nav style={{ borderBottom: '1px solid rgba(255,255,255,.08)', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.06em', color: '#f4f4f5', textDecoration: 'none' }}>crossagent.si</Link>
        <Link href="/" style={{ fontSize: 13, color: 'rgba(255,255,255,.4)', textDecoration: 'none' }}>← Back</Link>
      </nav>

      <main style={{ maxWidth: 680, margin: '0 auto', padding: '64px 24px 96px' }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: 12 }}>Legal</p>
        <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8, lineHeight: 1.2 }}>Privacy Policy</h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,.35)', marginBottom: 48 }}>Last updated: October 4, 2026</p>

        {[
          {
            title: 'What Crossagent.si is',
            body: `Crossagent.si is a Chrome extension and optional web dashboard that lets you route messages between AI assistants (Claude, ChatGPT, Gemini, and others) from inside their native chat interfaces. Native routing sends your messages directly to the target AI's website tab using your own logged-in account — no API key, no token limits, no data passing through our servers.`,
          },
          {
            title: 'What we collect',
            body: `When you use the optional Railway backend (API routing, memory storage), we store:
• Your user ID (a random string you generate or your Clerk account ID)
• Messages routed through the API and the AI responses to those messages
• Timestamps of interactions

We do not collect: your real name, payment info (handled entirely by Stripe), browsing history outside of AI chat pages, or any data from native-routing sessions (those bypass our servers entirely).`,
          },
          {
            title: 'Native routing — zero data collection',
            body: `When you use native routing (the default — @claude in ChatGPT, for example), your message goes directly from your browser to the target AI's website tab. No data touches our servers. The only data stored locally is your panel history in chrome.storage.local, which you can wipe at any time by pressing ✕ in the panel.`,
          },
          {
            title: 'Memory storage',
            body: `With your user ID configured, the extension stores a semantic summary of each API-routed conversation in our Railway database (PostgreSQL + pgvector). These summaries are used to provide context in future conversations. You can view and delete individual memories from the Memory tab in the extension panel or from the web dashboard at crossagent.si/memories.`,
          },
          {
            title: 'Third-party services',
            body: `We use:
• Railway — backend hosting (messages stored in their PostgreSQL infrastructure)
• Clerk — authentication for the web dashboard (governed by Clerk's privacy policy)
• Stripe — payment processing (we never see your card details)
• Groq — API-based AI responses when native routing is unavailable
• Anthropic and Google — Claude and Gemini API responses`,
          },
          {
            title: 'Data retention and deletion',
            body: `You can delete individual memories at any time from the Memory tab or dashboard. To delete your entire account and all associated data, email us at privacy@crossagent.si with your user ID. We will process deletion within 30 days.`,
          },
          {
            title: 'Contact',
            body: `Questions about this policy: privacy@crossagent.si`,
          },
        ].map(({ title, body }) => (
          <section key={title} style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, color: '#fff' }}>{title}</h2>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,.55)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{body}</p>
          </section>
        ))}
      </main>
    </div>
  )
}
