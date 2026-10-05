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

function QuoteCard({ text, author, platform, url }: { text: string; author: string; platform: string; url: string }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'block' }}>
      <div style={{ margin: '32px 0', padding: '24px 28px', background: '#fafafa', border: `1px solid ${BORDER}`, borderRadius: 12, cursor: 'pointer' }}>
        <div style={{ fontSize: 22, color: '#e5e5e5', lineHeight: 1, marginBottom: 12 }}>&ldquo;</div>
        <p style={{ fontSize: 16, color: TEXT, lineHeight: 1.65, margin: '0 0 16px', fontStyle: 'italic' }}>{text}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: SUBTLE }}>{author}</span>
          <span style={{ color: BORDER }}>·</span>
          <span style={{ fontSize: 12, fontFamily: MONO, color: MUTED }}>{platform} ↗</span>
        </div>
      </div>
    </a>
  )
}

export default function ResearchPost() {
  return (
    <div style={{ minHeight: '100vh', background: BG, fontFamily: SANS, color: TEXT }}>
      <PostNav />
      <article style={{ maxWidth: 680, margin: '0 auto', padding: '72px 32px 120px' }}>

        <div style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, fontWeight: 600, fontFamily: MONO, background: '#e0f2fe', color: '#0369a1' }}>Research</span>
            <span style={{ fontSize: 12, color: MUTED, fontFamily: MONO }}>October 3, 2026 · 5 min read</span>
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.15, margin: '0 0 20px', color: TEXT }}>
            I searched Reddit for this problem. What I found was everyone.
          </h1>
          <p style={{ fontSize: 19, color: MUTED, lineHeight: 1.65, margin: 0 }}>
            Before writing a line of code I searched Reddit, Hacker News, Twitter, and DEV Community for anyone complaining about switching between AI tools. I expected a few posts. I found hundreds. Here&apos;s what people actually said.
          </p>
        </div>

        <div style={{ height: 1, background: BORDER, margin: '0 0 48px' }} />

        <div style={{ fontSize: 17, lineHeight: 1.8, color: SUBTLE }}>

          <p>
            I have a rule I follow before building anything: search for people already complaining about the problem. Not to validate the idea — I already knew the problem existed because I had it myself. But to understand the shape of it. How people describe it. What language they use. What made them frustrated enough to post about it publicly.
          </p>
          <p>
            So before I wrote a single line of Crossagent, I spent a few hours on Reddit, HN, Twitter, and DEV Community searching for versions of this question: &ldquo;How do I use multiple AIs at once?&rdquo; and &ldquo;I keep switching between Claude and ChatGPT.&rdquo;
          </p>
          <p>
            What I found was that this problem has a name people keep independently inventing: <strong style={{ color: TEXT }}>human middleware</strong>. The person manually carrying context between AI systems that refuse to talk to each other.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 8px', letterSpacing: '-0.02em' }}>
            The LinkedIn post that stopped me
          </h2>
          <p style={{ marginBottom: 0 }}>
            The clearest statement of the problem I found wasn&apos;t on Reddit or HN. It was on LinkedIn:
          </p>

          <QuoteCard
            text="I hate switching between ChatGPT and Claude because with every new chat I have to re-explain my project, files, and goals. It's a total waste of time."
            author="Manthan Patel"
            platform="LinkedIn"
            url="https://www.linkedin.com/posts/leadgenmanthan_i-hate-switching-between-chatgpt-and-claude-activity-7383585489586388992-z3hv"
          />

          <p>
            That&apos;s it. That&apos;s the entire problem in two sentences. The tabs aren&apos;t the issue. The re-explaining is the issue.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 8px', letterSpacing: '-0.02em' }}>
            Hacker News: the workarounds people built
          </h2>
          <p style={{ marginBottom: 0 }}>
            On HN there was an Ask thread: &ldquo;How do you manage context/memory across multiple AI tools?&rdquo; The original poster described exactly what I was doing:
          </p>

          <QuoteCard
            text="I use Claude for some tasks, Cursor for coding, ChatGPT for research, and Perplexity for quick lookups — but the problem is none of them know what I've discussed with the others, so I end up re-explaining the same context repeatedly or copy-pasting from my Notion docs."
            author="Ask HN thread"
            platform="Hacker News"
            url="https://news.ycombinator.com/item?id=46885728"
          />

          <p>
            One reply that stood out: someone wrote that they keep three terminal sessions open and tell Claude and Codex to maintain a shared markdown file with progress, requirements, and decisions. That is an extraordinary amount of work to solve what should be a solved problem.
          </p>
          <p>
            Another HN thread — &ldquo;Is AI context-switching exhausting?&rdquo; — had a reply that described the psychological toll in a way I hadn&apos;t expected:
          </p>

          <QuoteCard
            text="It's like gambling — you're chasing a result that feels close but never actually arrives. That's where the exhaustion comes from."
            author="andy99"
            platform="Hacker News"
            url="https://news.ycombinator.com/item?id=44314471"
          />

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 8px', letterSpacing: '-0.02em' }}>
            DEV Community: developers describing it precisely
          </h2>

          <QuoteCard
            text="I spent a week tabbing between four AI chats to answer one question — ChatGPT for summaries, Claude for code, Gemini for its larger context window, and a local model for sensitive data. Every time I switched, I had to re-explain the project: what had already been tried, which ideas were rejected, what decisions were made."
            author="thatcooperguy"
            platform="DEV Community"
            url="https://dev.to/thatcooperguy/stop-switching-between-chatgpt-claude-and-gemini-i-automated-it-47o0"
          />

          <QuoteCard
            text="I use Claude, Gemini, ChatGPT, Manus and Cursor, sometimes for the same aspect of the same project. As a result, I can end up spending a lot of time moving outputs between tools... This gets annoying."
            author="lbdev22"
            platform="DEV Community"
            url="https://dev.to/lbdev22/ai-and-the-copy-paste-problem-1pg9"
          />

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 8px', letterSpacing: '-0.02em' }}>
            The irony post on Substack
          </h2>
          <p style={{ marginBottom: 0 }}>
            This one made me laugh:
          </p>

          <QuoteCard
            text="I was building in public about 'focus' while context-switching between 6 AI tools."
            author="KP"
            platform="Substack — Build In Public Hub"
            url="https://buildinpublichub.substack.com/p/we-preach-focus-while-context-switching"
          />

          <p>
            The people most aware of the problem are often the people posting productivity content about AI. They know the workflow is broken. They just don&apos;t have a fix.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 8px', letterSpacing: '-0.02em' }}>
            Then I found the Workday study
          </h2>
          <p>
            The most authoritative framing of the problem I found wasn&apos;t a Reddit comment — it was a May 2026 research report from Workday. Their VP of something called it directly:
          </p>

          <QuoteCard
            text="Too many employees are serving as the human middleware between disconnected AI systems."
            author="Daniel Pell, VP — Workday"
            platform="TechRadar · Workday Research"
            url="https://www.techradar.com/pro/too-many-employees-are-serving-as-the-human-middleware-between-disconnected-ai-systems-new-study-claims-workers-are-spending-a-whole-day-every-week-managing-ai-tools"
          />

          <p>
            The report title: <em>The Copy/Paste Economy: Why Task-Oriented AI Is Failing the Enterprise</em>. Workers spend nearly a full working day — 7 hours — per week copying information between AI tools.
          </p>
          <p>
            Seven hours a week. That&apos;s 364 hours a year, per person. For a problem that is fundamentally a routing problem.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            What the research told me about what to build
          </h2>
          <p>
            After reading all of this I had a clear picture of what Crossagent needed to be:
          </p>
          <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 12, margin: '0 0 24px' }}>
            <li><strong style={{ color: TEXT }}>No re-explaining.</strong> The context from one AI has to carry to the others. That&apos;s Engram — the memory layer that stores what you talked about and injects it before every message.</li>
            <li><strong style={{ color: TEXT }}>Stay where you are.</strong> People aren&apos;t frustrated by having multiple AIs. They&apos;re frustrated by having to leave the one they&apos;re using. The panel stays in the tab you&apos;re already in.</li>
            <li><strong style={{ color: TEXT }}>Works with existing subscriptions.</strong> No one wants to pay again. Native routing uses your own accounts — your ChatGPT Plus, your Claude Pro, your Gemini Advanced. Crossagent costs nothing extra.</li>
            <li><strong style={{ color: TEXT }}>No new workflow.</strong> @mention is already how people think about tagging. It&apos;s Discord syntax, it&apos;s Twitter syntax. It felt like the right primitive.</li>
          </ul>

          <p>
            The research didn&apos;t change what I built. It confirmed that what I was already building was the right thing — and gave me the exact words people use to describe why they need it.
          </p>
          <p>
            All those public posts are still there. Every one of them is a real person, still doing this manually today.
          </p>

          <div style={{ marginTop: 64, paddingTop: 32, borderTop: `1px solid ${BORDER}` }}>
            <p style={{ fontSize: 14, color: MUTED, margin: '0 0 4px' }}>Written by</p>
            <p style={{ fontSize: 16, fontWeight: 600, color: TEXT, margin: '0 0 4px' }}>Tanmay Sangam</p>
            <p style={{ fontSize: 14, color: MUTED, margin: 0 }}>Builder, Crossagent &nbsp;·&nbsp; Northeastern University &nbsp;·&nbsp; Boston</p>
          </div>
        </div>

        <div style={{ marginTop: 64, padding: '36px', background: '#fafafa', border: `1px solid ${BORDER}`, borderRadius: 14, textAlign: 'center' }}>
          <p style={{ fontSize: 18, fontWeight: 600, color: TEXT, margin: '0 0 8px' }}>You&apos;re probably doing this right now.</p>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 20px' }}>Install Crossagent. Stop being the middleware.</p>
          <a href={CWS_URL} target="_blank" rel="noreferrer"
            style={{ background: TEXT, color: BG, padding: '12px 24px', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
            Add to Chrome — free →
          </a>
        </div>

        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Link href="/blog/origin" style={{ textDecoration: 'none' }}>
            <div style={{ padding: '20px 22px', border: `1px solid ${BORDER}`, borderRadius: 12, background: BG }}>
              <p style={{ fontSize: 11, fontFamily: MONO, color: MUTED, margin: '0 0 8px' }}>← PREVIOUS</p>
              <p style={{ fontSize: 14, fontWeight: 600, color: TEXT, margin: 0, lineHeight: 1.4 }}>I built Crossagent in a weekend because I had 7 AI tabs open</p>
            </div>
          </Link>
          <Link href="/blog/how-it-works" style={{ textDecoration: 'none' }}>
            <div style={{ padding: '20px 22px', border: `1px solid ${BORDER}`, borderRadius: 12, background: BG }}>
              <p style={{ fontSize: 11, fontFamily: MONO, color: MUTED, margin: '0 0 8px' }}>NEXT →</p>
              <p style={{ fontSize: 14, fontWeight: 600, color: TEXT, margin: 0, lineHeight: 1.4 }}>How @mention routing works: the technical story</p>
            </div>
          </Link>
        </div>
      </article>
    </div>
  )
}
