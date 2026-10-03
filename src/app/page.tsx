import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import Link from 'next/link'

const thread = [
  { who: 'you', msg: 'Plan a 7 day trip to Japan under $2000.', dim: true },
  { who: 'chatgpt', msg: 'Day 1: Arrive Tokyo. Shinjuku hotel $80/night. Day 2: Shibuya, Harajuku, Meiji Shrine...', dim: false },
  { who: 'you', msg: '@claude what would you change about this plan?', dim: true },
  { who: 'claude · crossagent.si', msg: "I'd swap day 4 for Kyoto instead of Osaka. The bullet train is $60 and Fushimi Inari alone is worth two days.", dim: false, agent: true },
  { who: 'you', msg: '@gemini find me the cheapest flights from JFK.', dim: true },
  { who: 'gemini · crossagent.si', msg: 'ANA has JFK→NRT for $680 round trip departing Saturday. Book 3 weeks out for best rates.', dim: false, agent: true },
]

export default function Home() {
  return (
    <main>
      {/* Nav */}
      <nav className="nav">
        <div className="nav-inner">
          <span className="nav-logo">crossagent.si</span>
          <div className="nav-right">
            <Link href="#how" className="nav-link">How it works</Link>
            <Link href="/pricing" className="nav-link">Pricing</Link>
            <SignedOut>
              <SignInButton mode="modal">
                <button className="nav-btn">Sign in</button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/memories" className="nav-link">Memories</Link>
              <Link href="/dashboard" className="nav-btn">Dashboard →</Link>
              <UserButton />
            </SignedIn>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <p className="eyebrow">Cross-agent protocol</p>
          <h1>Your AIs should<br />talk to each other.</h1>
          <p className="hero-sub">
            Type <code>@claude</code> inside ChatGPT. Claude responds in the same thread.
            Full context. Shared memory. Email receipt.
          </p>
          <div className="hero-cta">
            <SignedOut>
              <SignInButton mode="modal">
                <button className="btn-primary">Get started free</button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard" className="btn-primary">Go to dashboard →</Link>
            </SignedIn>
            <a href="#how" className="btn-ghost">How it works ↓</a>
          </div>
        </div>
      </section>

      {/* Live thread demo */}
      <section className="demo-section">
        <div className="demo-inner">
          <div className="demo-window">
            <div className="demo-titlebar">
              <div className="demo-dot red" />
              <div className="demo-dot yellow" />
              <div className="demo-dot green" />
              <span className="demo-title">chatgpt.com — live thread</span>
            </div>
            <div className="demo-body">
              {thread.map((row, i) => (
                <div key={i}>
                  <div className="demo-row">
                    <span className={`demo-who${row.agent ? ' agent' : ''}`}>{row.who}</span>
                    <span className={`demo-msg${row.dim ? ' dim' : ''}`}>{row.msg}</span>
                  </div>
                  {i < thread.length - 1 && <hr className="demo-divider" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-light" id="how">
        <div className="section-inner">
          <p className="section-eyebrow">How it works</p>
          <h2 className="section-title">Three steps.<br />Zero tab switching.</h2>
          <div className="steps-grid">
            {[
              {
                n: '01',
                title: 'Tag any AI',
                body: 'Type @claude, @gemini, or @chatgpt inside any AI chat. The browser extension intercepts it before the host AI even sees it.',
              },
              {
                n: '02',
                title: 'They respond in thread',
                body: 'The tagged AI reads the full conversation thread, responds with that context, and its reply is injected right below the last message.',
              },
              {
                n: '03',
                title: 'Memory + receipt',
                body: 'Every interaction is stored in your memory layer. Any AI can recall what others said. You get an email receipt as verifiable proof.',
              },
            ].map((s) => (
              <div className="step" key={s.n}>
                <p className="step-num">{s.n}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Memory */}
      <section className="memory-section" id="memory">
        <div className="memory-inner">
          <p className="section-eyebrow" style={{ marginBottom: 16 }}>Persistent memory</p>
          <h2 className="section-title" style={{ fontSize: 'clamp(24px,3vw,36px)', marginBottom: 40 }}>
            Your AI remembers<br />where it's been.
          </h2>
          <div className="memory-card">
            <div className="memory-card-header">
              <div className="memory-card-dot" />
              <span className="memory-card-label">memory query — gemini.google.com</span>
            </div>
            <div className="memory-card-body">
              {[
                { who: 'you', text: 'Hey, did you go anywhere today?' },
                { who: 'gemini', text: 'Yes — I was called into ChatGPT at 4:32 PM via crossagent.si. You asked me to critique a travel plan and find flights from JFK. The receipt is in your email.', response: true },
              ].map((r, i) => (
                <div className="mem-line" key={i}>
                  <span className="mem-who">{r.who}</span>
                  <span className={`mem-text${r.response ? ' response' : ''}`}>{r.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Your agents.<br />One thread.</h2>
        <p>Install the extension. Tag any AI. Done.</p>
        <SignedOut>
          <SignInButton mode="modal">
            <button className="btn-primary">Start for free</button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <Link href="/dashboard" className="btn-primary">Go to dashboard →</Link>
        </SignedIn>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <span>crossagent.si</span>
          <span>your agents. your memory. your protocol.</span>
        </div>
      </footer>
    </main>
  )
}
