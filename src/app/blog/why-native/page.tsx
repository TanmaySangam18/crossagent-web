import Link from 'next/link'

const BG = '#ffffff'
const TEXT = '#0a0a0a'
const MUTED = '#666666'
const SUBTLE = '#444444'
const BORDER = '#e5e5e5'
const ACCENT = '#2563eb'
const MONO = '"SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Helvetica, Arial, sans-serif'
const CWS_URL = '/install'

function PostNav() {
  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: BG, borderBottom: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: TEXT, fontFamily: MONO, fontSize: 15, fontWeight: 500 }}>
          <span style={{ color: ACCENT, fontSize: 16 }}>◈</span>
          crossagent.si
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Link href="/blog" style={{ color: SUBTLE, textDecoration: 'none', fontSize: 14 }}>← Blog</Link>
          <a href={CWS_URL} target="_blank" rel="noreferrer"
            style={{ background: TEXT, color: BG, padding: '8px 16px', borderRadius: 7, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
            Add to Chrome
          </a>
        </div>
      </div>
    </nav>
  )
}

export default function WhyNativePost() {
  return (
    <div style={{ minHeight: '100vh', background: BG, fontFamily: SANS, color: TEXT }}>
      <PostNav />
      <article style={{ maxWidth: 680, margin: '0 auto', padding: '72px 32px 120px' }}>

        <div style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, fontWeight: 600, fontFamily: MONO, background: '#fef3c7', color: '#b45309' }}>Privacy</span>
            <span style={{ fontSize: 12, color: MUTED, fontFamily: MONO }}>October 4, 2026 · 4 min read</span>
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.15, margin: '0 0 20px', color: TEXT }}>
            Why we route natively — and what it means for your data
          </h1>
          <p style={{ fontSize: 19, color: MUTED, lineHeight: 1.65, margin: 0 }}>
            Most multi-AI tools route your messages through their own server, charge you per token, and store everything. Crossagent routes through your browser&apos;s own authenticated sessions instead. Here is why that decision changes everything about privacy, cost, and trust.
          </p>
        </div>

        <div style={{ height: 1, background: BORDER, margin: '0 0 48px' }} />

        <div style={{ fontSize: 17, lineHeight: 1.8, color: SUBTLE }}>

          <p>
            There are two ways to build a tool that routes messages between AI systems.
          </p>
          <p>
            The first way: you take the user&apos;s message, send it to your own server, your server calls the AI&apos;s API with your API key, gets a response, and sends it back. Every message passes through your infrastructure. You need API keys, you bill per token, and you see everything.
          </p>
          <p>
            The second way: you route through the user&apos;s own browser session. The user is already logged into Claude. You inject their message into Claude&apos;s input field — the same way they would have typed it. Claude processes it through their existing session. The response comes back through Claude&apos;s normal stream. Nothing touches your server.
          </p>
          <p>
            Crossagent uses the second way. I want to explain exactly why.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            The API-proxy model has three problems
          </h2>

          <p>
            <strong style={{ color: TEXT }}>Problem 1: It costs you money even when you already paid.</strong> You have Claude Pro. You pay $20/month. If I route through my API, I&apos;m calling Claude through a separate API key. Your $20 is useless. I bill you per-token on top. You&apos;re paying twice for the same AI.
          </p>
          <p>
            <strong style={{ color: TEXT }}>Problem 2: Your data goes to a server you didn&apos;t choose.</strong> When you type something sensitive — a business strategy, a personal problem, code from a private repo — and it goes through a proxy, it lives on that proxy&apos;s server. In their logs. Under their retention policy. Controlled by whoever operates that server and whoever can compel them legally.
          </p>
          <p>
            <strong style={{ color: TEXT }}>Problem 3: You lose the context of your existing sessions.</strong> Claude remembers your previous conversations when you use it directly. When you route through an API, you lose that. You get a blank slate Claude with no memory of your project, your preferences, or your history.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            Native routing fixes all three
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, margin: '24px 0' }}>
            {[
              {
                icon: '◯',
                title: 'Your subscription. Your rate limits. Your context.',
                body: "When Crossagent routes @claude natively, Claude sees it as your message from your account. Your Claude Pro conversation history is intact. Your rate limits apply. Your system prompt, if you've set one, is active. Nothing is bypassed.",
              },
              {
                icon: '◈',
                title: 'Zero bytes of your messages reach our servers.',
                body: "On the native path, there is no network call to railway.app or any Crossagent endpoint. You can verify this right now: open Chrome DevTools, go to Network, filter by XHR, and type @claude in ChatGPT. Watch the requests. You will see claude.ai. You will not see our server.",
              },
              {
                icon: '⬡',
                title: "We can't read your messages even if we wanted to.",
                body: "The architecture makes this technically impossible on the native path. The extension works entirely within your browser's sandbox. Your message goes from your keypress to Claude's input element through Chrome's inter-tab messaging API — a local IPC channel, not a network socket.",
              },
            ].map(item => (
              <div key={item.title} style={{ padding: '24px 28px', border: `1px solid ${BORDER}`, borderRadius: 12, background: BG }}>
                <div style={{ fontSize: 18, color: ACCENT, marginBottom: 10 }}>{item.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: TEXT, marginBottom: 8 }}>{item.title}</div>
                <div style={{ fontSize: 14, color: MUTED, lineHeight: 1.65 }}>{item.body}</div>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            What about the memory layer?
          </h2>
          <p>
            Engram — the memory system — does touch our server. When you have a cross-agent conversation, a summary is stored in our Railway backend so it can be recalled in future sessions. This is the only moment data leaves your browser.
          </p>
          <p>
            A few things to know about how Engram handles this:
          </p>
          <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10, margin: '16px 0 24px' }}>
            <li>Your memories are tied to a random client-generated ID with a <code style={{ fontFamily: MONO, fontSize: 14, background: '#f4f4f5', padding: '1px 5px', borderRadius: 3 }}>ca_</code> prefix. No email, no name, no account required.</li>
            <li>You can delete any individual memory from the panel with a single click.</li>
            <li>You can wipe everything at once via the API: <code style={{ fontFamily: MONO, fontSize: 14, background: '#f4f4f5', padding: '1px 5px', borderRadius: 3 }}>DELETE /memory/delete/all?userId=</code></li>
            <li>The backend code is MIT licensed and self-hostable. If you want your memories on your own infrastructure, you can point the extension at your own deployment.</li>
            <li>Native routing — the @mention calls — never touches Engram. Those are completely separate systems.</li>
          </ul>
          <p>
            You can use Crossagent with Engram disabled entirely and still get unlimited @mention routing. The memory layer is opt-in by design.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            The test
          </h2>
          <p>
            Here is how I verify that native routing is real every time I make a change:
          </p>
          <p>
            Disconnect from the internet. Open Claude and ChatGPT in separate tabs. They&apos;ve already loaded. Type <code style={{ fontFamily: MONO, fontSize: 15, background: '#f4f4f5', padding: '1px 6px', borderRadius: 4 }}>@claude test</code> in ChatGPT.
          </p>
          <p>
            It works. Claude responds. Because the routing was always happening inside your browser, not through a server somewhere.
          </p>
          <p>
            That&apos;s the whole point. Your data is yours. Your subscriptions are yours. Crossagent just connects them.
          </p>

          <div style={{ marginTop: 64, paddingTop: 32, borderTop: `1px solid ${BORDER}` }}>
            <p style={{ fontSize: 14, color: MUTED, margin: '0 0 4px' }}>Written by</p>
            <p style={{ fontSize: 16, fontWeight: 600, color: TEXT, margin: '0 0 4px' }}>Tanmay Sangam</p>
            <p style={{ fontSize: 14, color: MUTED, margin: 0 }}>Builder, Crossagent &nbsp;·&nbsp; Northeastern University &nbsp;·&nbsp; Boston</p>
          </div>
        </div>

        <div style={{ marginTop: 64, padding: '36px', background: '#fafafa', border: `1px solid ${BORDER}`, borderRadius: 14, textAlign: 'center' }}>
          <p style={{ fontSize: 18, fontWeight: 600, color: TEXT, margin: '0 0 8px' }}>No API key. No proxy. No extra cost.</p>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 20px' }}>Install Crossagent and use your existing AI subscriptions the way they were meant to work.</p>
          <a href={CWS_URL} target="_blank" rel="noreferrer"
            style={{ background: TEXT, color: BG, padding: '12px 24px', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
            Add to Chrome — free →
          </a>
        </div>
      </article>
    </div>
  )
}
