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

export default function OriginPost() {
  return (
    <div style={{ minHeight: '100vh', background: BG, fontFamily: SANS, color: TEXT }}>
      <PostNav />
      <article style={{ maxWidth: 680, margin: '0 auto', padding: '72px 32px 120px' }}>

        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, fontWeight: 600, fontFamily: MONO, background: '#f5f3ff', color: '#6b21a8' }}>Origin</span>
            <span style={{ fontSize: 12, color: MUTED, fontFamily: MONO }}>October 2, 2026 · 4 min read</span>
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.15, margin: '0 0 20px', color: TEXT }}>
            I built Crossagent in a weekend because I had 7 AI tabs open
          </h1>
          <p style={{ fontSize: 19, color: MUTED, lineHeight: 1.65, margin: 0 }}>
            At some point I counted: ChatGPT, Claude, Gemini, Perplexity, Grok. Five tabs. And I was copy-pasting between all of them. That was the moment I decided to build the thing that should already exist.
          </p>
        </div>

        <div style={{ height: 1, background: BORDER, margin: '0 0 48px' }} />

        {/* Body */}
        <div style={{ fontSize: 17, lineHeight: 1.8, color: SUBTLE }}>

          <p>
            I was trying to write a technical proposal. The task was simple enough: explain how a caching layer should work for a distributed system, with tradeoffs.
          </p>
          <p>
            I opened ChatGPT. Asked it. Got an answer. Then I thought — I wonder what Claude thinks. So I opened Claude, typed the whole question again. Got a different take. Then Gemini for the Google infrastructure angle. Then Perplexity because I wanted sourced information, not hallucinations.
          </p>
          <p>
            At some point I looked up at my browser and counted five tabs. And I was manually copying text between them — pasting Claude&apos;s answer into ChatGPT so it could react, pasting both into Gemini so it could synthesize.
          </p>
          <p style={{ fontWeight: 600, color: TEXT }}>
            I was the middleware. I was literally doing the job that software should do.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            The thing that annoyed me most wasn&apos;t the tabs
          </h2>
          <p>
            It was the re-explaining. Every time I switched to a new AI, I had to re-establish context. Who I was. What I was building. What we&apos;d already covered. Claude didn&apos;t know what I&apos;d told ChatGPT. ChatGPT didn&apos;t know what Gemini had said. They were complete strangers to each other and to my session.
          </p>
          <p>
            I started keeping a running Notion doc just to paste into each AI as a preamble. That&apos;s when I realized this had become absurd.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            I looked for something that solved it. Nothing did.
          </h2>
          <p>
            I searched for multi-AI tools. There were a few. Most of them used API keys — which meant I was paying per-token on top of my existing subscriptions. Some of them proxied everything through their own server, which meant my Claude Pro subscription was useless and my data was going somewhere I hadn&apos;t agreed to.
          </p>
          <p>
            What I actually wanted was simple: I want to stay in ChatGPT, type @claude, and have Claude respond in a panel beside me. Using my Claude account. No API key. No proxy. No new subscription.
          </p>
          <p>
            That tool didn&apos;t exist.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            So I built it over a weekend
          </h2>
          <p>
            I&apos;m a software engineering student at Northeastern. I&apos;d built Chrome extensions before — nothing serious, mostly for coursework. But the architecture for this was clear in my head from the start.
          </p>
          <p>
            A content script on every AI tab that listens for @mentions. A background service worker that routes the message to the right tab. A MutationObserver that waits for the response to finish streaming. A floating panel that renders everything.
          </p>
          <p>
            The first version worked on Saturday afternoon. It only supported ChatGPT, Claude, and Gemini. It had no memory, no backend, no @all. Just raw @mention routing between three tabs. I used it to answer the same caching question I&apos;d been working on — and got all three answers in one panel without switching tabs once.
          </p>

          <div style={{ margin: '48px 0', padding: '28px 32px', background: '#fafafa', border: `1px solid ${BORDER}`, borderRadius: 12 }}>
            <p style={{ fontSize: 16, fontStyle: 'italic', color: TEXT, margin: 0, lineHeight: 1.7 }}>
              &ldquo;I used it to answer the same caching question I&apos;d been working on — and got all three answers in one panel without switching tabs once.&rdquo;
            </p>
          </div>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            What happened after that
          </h2>
          <p>
            I kept adding things. Perplexity for real-time search. Grok. Mistral. Copilot. The @all command — send to all 7 simultaneously, get everything back at once, synthesized by Claude. Agent roles so each AI has a personality: one&apos;s the writer, one&apos;s the coder, one&apos;s the researcher.
          </p>
          <p>
            Then a memory layer — Engram — so the AIs remember who you are across sessions. Not from you re-explaining. From watching your conversations and storing the important parts.
          </p>
          <p>
            It&apos;s v2.4.0 now. Still free. Still native routing. Still no API key.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            What I think this is
          </h2>
          <p>
            I think most people who use multiple AI tools have already invented this workflow — manually. They have their preferred AI for each job. They have a system for passing context between them. They&apos;re doing it by hand because no one built the automation layer.
          </p>
          <p>
            Crossagent is that layer. The protocol that connects your AIs the way your clipboard connects your apps — invisibly, instantly, without asking you to change how you work.
          </p>
          <p style={{ color: TEXT }}>
            It should have existed already. Now it does.
          </p>

          <div style={{ marginTop: 64, paddingTop: 32, borderTop: `1px solid ${BORDER}` }}>
            <p style={{ fontSize: 14, color: MUTED, margin: '0 0 4px' }}>Written by</p>
            <p style={{ fontSize: 16, fontWeight: 600, color: TEXT, margin: '0 0 4px' }}>Tanmay Sangam</p>
            <p style={{ fontSize: 14, color: MUTED, margin: 0 }}>Builder, Crossagent &nbsp;·&nbsp; Northeastern University &nbsp;·&nbsp; Boston</p>
          </div>
        </div>

        {/* CTA */}
        <div style={{ marginTop: 64, padding: '36px', background: '#fafafa', border: `1px solid ${BORDER}`, borderRadius: 14, textAlign: 'center' }}>
          <p style={{ fontSize: 18, fontWeight: 600, color: TEXT, margin: '0 0 8px' }}>Try it yourself.</p>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 20px' }}>Install the extension. Open Claude and ChatGPT. Type @claude inside ChatGPT.</p>
          <a href={CWS_URL} target="_blank" rel="noreferrer"
            style={{ background: TEXT, color: BG, padding: '12px 24px', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
            Add to Chrome — free →
          </a>
        </div>

        {/* Next post */}
        <div style={{ marginTop: 32 }}>
          <Link href="/blog/research" style={{ textDecoration: 'none' }}>
            <div style={{ padding: '24px 28px', border: `1px solid ${BORDER}`, borderRadius: 12, background: BG }}>
              <p style={{ fontSize: 11, fontFamily: MONO, color: MUTED, margin: '0 0 8px' }}>NEXT POST</p>
              <p style={{ fontSize: 16, fontWeight: 600, color: TEXT, margin: 0 }}>I searched Reddit for this problem. What I found was everyone. →</p>
            </div>
          </Link>
        </div>
      </article>
    </div>
  )
}
