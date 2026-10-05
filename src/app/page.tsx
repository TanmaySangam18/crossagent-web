'use client'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useAuth, SignInButton } from '@clerk/nextjs'
import Link from 'next/link'

const BG = '#ffffff'
const TEXT = '#0a0a0a'
const MUTED = '#666666'
const SUBTLE = '#444444'
const BORDER = '#e5e5e5'
const ACCENT = '#2563eb'
const ACCENT_BG = '#eff6ff'
const MONO = '"SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Helvetica, Arial, sans-serif'

const CWS_URL = 'https://github.com/TanmaySangam18/crossagent-extension/releases/tag/v2.4.0'

const AGENTS = [
  { name: 'Claude',      color: '#da7756', mention: '@claude' },
  { name: 'ChatGPT',    color: '#10a37f', mention: '@chatgpt' },
  { name: 'Gemini',     color: '#4285f4', mention: '@gemini' },
  { name: 'Perplexity', color: '#20808d', mention: '@perplexity' },
  { name: 'Grok',       color: '#1d9bf0', mention: '@grok' },
  { name: 'Mistral',    color: '#ff7000', mention: '@mistral' },
  { name: 'Copilot',    color: '#0078d4', mention: '@copilot' },
]

function Reveal({ children, delay = 0, y = 20, style }: {
  children: React.ReactNode; delay?: number; y?: number; style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  )
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: BG, borderBottom: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: TEXT, fontFamily: MONO, fontSize: 15, fontWeight: 500 }}>
          <span style={{ color: ACCENT, fontSize: 16 }}>◈</span>
          crossagent.si
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {[
            { label: 'Blog', href: '/blog' },
            { label: 'Changelog', href: '/changelog' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Dashboard', href: '/dashboard' },
          ].map(l => (
            <Link key={l.label} href={l.href} style={{ color: SUBTLE, textDecoration: 'none', fontSize: 14, fontFamily: SANS }}>{l.label}</Link>
          ))}
          <a href={CWS_URL} target="_blank" rel="noreferrer"
            style={{ background: TEXT, color: BG, padding: '8px 16px', borderRadius: 7, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
            Add to Chrome
          </a>
        </div>
      </div>
    </nav>
  )
}

// ─── Sidebar mockup ───────────────────────────────────────────────────────────
function SidebarMockup() {
  const messages = [
    { agent: 'Claude',  color: '#da7756', text: 'The tradeoff is mainly around latency vs. cost. Use streaming for UX, batch for throughput.' },
    { agent: 'Gemini',  color: '#4285f4', text: "I'd add: check your token budget first. Gemini 1.5 Pro handles long context better here." },
    { agent: 'ChatGPT', color: '#10a37f', text: "Agreed. Also consider function calling — it's more predictable than free-form output for this use case." },
  ]
  const [visible, setVisible] = useState(0)
  useEffect(() => {
    if (visible >= messages.length) return
    const t = setTimeout(() => setVisible(v => v + 1), visible === 0 ? 800 : 1400)
    return () => clearTimeout(t)
  }, [visible])

  return (
    <div style={{ width: 340, borderRadius: 14, background: '#18181b', color: '#f4f4f5', fontFamily: SANS, fontSize: 13, boxShadow: '0 24px 64px rgba(0,0,0,0.18)', overflow: 'hidden', border: '1px solid #2a2a2e' }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #2a2a2e', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: 'linear-gradient(135deg,#da7756,#4285f4)' }} />
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>CROSSAGENT.SI</span>
      </div>
      <div style={{ padding: '14px 14px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ background: 'rgba(255,255,255,0.09)', borderRadius: '12px 12px 3px 12px', padding: '8px 12px', maxWidth: '80%', fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>
            <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.08em' }}>→ @claude @gemini @chatgpt</div>
            what&apos;s the best approach for streaming LLM responses?
          </div>
        </div>
      </div>
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {messages.slice(0, visible).map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: m.color }} />
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: m.color }}>{m.agent}</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '3px 12px 12px 12px', padding: '9px 12px', fontSize: 13, lineHeight: 1.55, color: 'rgba(255,255,255,0.85)' }}>
              {m.text}
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)', marginTop: 3, paddingLeft: 2 }}>native {m.agent.toLowerCase()}</div>
          </motion.div>
        ))}
        {visible < messages.length && (
          <div style={{ display: 'flex', gap: 4, paddingLeft: 2 }}>
            {[0,1,2].map(i => (
              <motion.div key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.25)' }}
                animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
            ))}
          </div>
        )}
      </div>
      <div style={{ borderTop: '1px solid #2a2a2e', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ flex: 1, background: '#222226', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
          Ask @claude, @gemini, @groq&hellip;
        </div>
      </div>
    </div>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{ padding: '80px 32px 64px', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 64, alignItems: 'center' }}>
        <div>
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px', border: `1px solid ${BORDER}`, borderRadius: 999, fontSize: 12, fontFamily: MONO, color: SUBTLE, marginBottom: 28 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
              v2.4.0 — 7 AI platforms connected
            </div>
          </Reveal>
          <Reveal delay={0.04}>
            <h1 style={{ fontSize: 58, lineHeight: 1.04, letterSpacing: '-0.028em', fontWeight: 600, color: TEXT, margin: 0 }}>
              One tab.<br />All your AIs.<br />One memory.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ fontSize: 19, color: MUTED, marginTop: 24, lineHeight: 1.6, maxWidth: 540 }}>
              Type <span style={{ fontFamily: MONO, color: TEXT, fontSize: 16 }}>@claude</span>, <span style={{ fontFamily: MONO, color: TEXT, fontSize: 16 }}>@gemini</span>, or <span style={{ fontFamily: MONO, color: TEXT, fontSize: 16 }}>@all</span> inside any AI chat.
              Every AI responds in a sidebar — right where you are.
              No tab switching. No repeating yourself. No API key.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 32 }}>
              <a href={CWS_URL} target="_blank" rel="noreferrer"
                style={{ background: TEXT, color: BG, padding: '13px 22px', borderRadius: 8, fontSize: 15, fontWeight: 500, textDecoration: 'none' }}>
                Add to Chrome — it&apos;s free →
              </a>
              <Link href="/dashboard" style={{ color: SUBTLE, fontSize: 14, textDecoration: 'none' }}>
                Open dashboard ↗
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.22}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 24, flexWrap: 'wrap' }}>
              {AGENTS.map(a => (
                <span key={a.name} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', border: `1px solid ${BORDER}`, borderRadius: 999, fontSize: 12, fontFamily: MONO, color: SUBTLE }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: a.color, display: 'inline-block' }} />
                  {a.mention}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <SidebarMockup />
        </Reveal>
      </div>
    </section>
  )
}

// ─── Proof Bar ────────────────────────────────────────────────────────────────
function ProofBar() {
  const stats = [
    { value: '7', label: 'AI platforms supported' },
    { value: '0', label: 'API keys required' },
    { value: '< 300ms', label: 'routing overhead' },
    { value: '100%', label: 'native on free path' },
  ]
  return (
    <section style={{ borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}`, background: '#fafafa' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {stats.map((s, i) => (
          <div key={s.label} style={{ padding: '32px 24px', borderRight: i < 3 ? `1px solid ${BORDER}` : 'none', textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 700, color: TEXT, letterSpacing: '-0.03em', fontFamily: MONO }}>{s.value}</div>
            <div style={{ fontSize: 13, color: MUTED, marginTop: 6 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Three Hooks ──────────────────────────────────────────────────────────────
function ThreeHooks() {
  const hooks = [
    {
      icon: '◈',
      iconColor: ACCENT,
      tag: 'How it works',
      tagBg: ACCENT_BG,
      tagFg: '#1d4ed8',
      label: '@mention routing',
      headline: 'One tab. All your AIs.',
      body: "Type @claude inside ChatGPT — or @grok inside Claude. The target AI answers in a sidebar using your own existing account. No API key. No new subscription. No proxy. Your messages never touch our server.",
    },
    {
      icon: '⬡',
      iconColor: '#7c3aed',
      tag: 'Most used feature',
      tagBg: '#f5f3ff',
      tagFg: '#5b21b6',
      label: '@all broadcast',
      headline: 'Seven answers. One synthesis.',
      body: "Type @all and every AI responds simultaneously — ChatGPT, Claude, Gemini, Perplexity, Grok, Mistral, Copilot. Claude reads all seven and synthesizes the final answer. One question. Seven experts. Under 40 seconds.",
    },
    {
      icon: '◯',
      iconColor: '#0ea5e9',
      tag: 'Biggest differentiator',
      tagBg: '#f0f9ff',
      tagFg: '#0369a1',
      label: 'Engram memory',
      headline: 'Your AIs finally remember you.',
      body: "Every cross-AI conversation is distilled into facts, preferences, and episodes — stored in Engram, recalled across every session and every platform. Switch from ChatGPT to Claude mid-project and pick up exactly where you left off.",
    },
  ]
  return (
    <section style={{ borderTop: `1px solid ${BORDER}`, background: '#fafafa' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 32px' }}>
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ fontSize: 12, fontFamily: MONO, color: ACCENT, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10, margin: '0 0 10px' }}>Why Crossagent</p>
            <h2 style={{ fontSize: 38, fontWeight: 700, letterSpacing: '-0.025em', color: TEXT, margin: 0 }}>Three things nobody else does.</h2>
          </div>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {hooks.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.08}>
              <div style={{ padding: '36px 32px', border: `1px solid ${BORDER}`, borderRadius: 16, background: BG, height: '100%', boxSizing: 'border-box' }}>
                <div style={{ fontSize: 26, color: h.iconColor, marginBottom: 20, lineHeight: 1 }}>{h.icon}</div>
                <div style={{ display: 'inline-block', fontSize: 10, padding: '3px 9px', borderRadius: 4, fontWeight: 600, fontFamily: MONO, background: h.tagBg, color: h.tagFg, marginBottom: 16 }}>{h.tag}</div>
                <div style={{ fontSize: 11, fontFamily: MONO, color: MUTED, marginBottom: 10, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{h.label}</div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: TEXT, letterSpacing: '-0.02em', margin: '0 0 14px', lineHeight: 1.2 }}>{h.headline}</h3>
                <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.7, margin: 0 }}>{h.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Requested ────────────────────────────────────────────────────────────────
function Requested() {
  const requests = [
    {
      text: "anyone aware of a service where I could plugin my api keys...and it asks the same question to all 3?",
      author: 'gtech1',
      platform: 'Hacker News',
      url: 'https://news.ycombinator.com/item?id=44549209',
      label: 'That\'s @all.',
      labelColor: '#15803d',
      labelBg: '#dcfce7',
    },
    {
      text: "How to use GPT, Claude, Gemini simultaneously without context switching? We've all experienced the challenges of toggling between different models. It's time-consuming and inefficient.",
      author: 'Anh Ngo Austin',
      platform: 'LinkedIn · 6,747 followers',
      url: 'https://www.linkedin.com/posts/anh-ngo-austin_how-to-use-gpt-claude-gemini-simultaneously-activity-7186632736009261056-pLvF',
      label: 'That\'s Crossagent.',
      labelColor: ACCENT,
      labelBg: ACCENT_BG,
    },
    {
      text: "I regularly run ChatGPT and Claude side-by-side. ChatGPT gets the same task done, while Claude just doesn't... I am souring on Anthropic based on my recent experiences. What is the point of an AI tool if I have to manually click 3-4x to have it complete my task?",
      author: 'Gergely Orosz (@GergelyOrosz)',
      platform: 'X / Twitter · The Pragmatic Engineer',
      url: 'https://x.com/GergelyOrosz/status/2048033730317390007',
      label: 'That\'s the problem.',
      labelColor: '#92400e',
      labelBg: '#fef3c7',
    },
    {
      text: "was just talking with another friend around how necessary this is, so happy to find this",
      author: 'leila',
      platform: 'Product Hunt · multi-AI tool review',
      url: 'https://www.producthunt.com/products/chatbetter/reviews?review=1272534',
      label: 'Active demand.',
      labelColor: '#6b21a8',
      labelBg: '#f5f3ff',
    },
    {
      text: "I'm lost between ChatGPT vs Claude vs Gemini... which subscriptions to take? We shouldn't need 10 AI subscriptions.",
      author: 'maniknt28',
      platform: 'Hacker News · Show HN',
      url: 'https://news.ycombinator.com/item?id=44549209',
      label: 'That\'s the gap.',
      labelColor: '#15803d',
      labelBg: '#dcfce7',
    },
    {
      text: "I was the copy-paste middleman between AI models. I'd ask ChatGPT a question, copy the answer, paste it into Claude for a second opinion, then check with Gemini.",
      author: 'unioney',
      platform: 'DEV Community',
      url: 'https://dev.to/unioney/what-happens-when-you-put-multiple-ai-models-in-the-same-real-time-conversation-36ad',
      label: 'That\'s you, before Crossagent.',
      labelColor: '#b45309',
      labelBg: '#fef3c7',
    },
  ]

  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ height: 1, flex: 1, background: BORDER }} />
            <span style={{ fontSize: 11, fontFamily: MONO, color: MUTED, letterSpacing: '0.1em' }}>PEOPLE ASKED FOR THIS · PUBLIC POSTS</span>
            <div style={{ height: 1, flex: 1, background: BORDER }} />
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: '0 0 12px' }}>
            Before Crossagent, people were already looking for it.
          </h2>
          <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.6, maxWidth: 620, margin: 0 }}>
            On Reddit, HN, LinkedIn, Twitter. Asking the same question in different words.
            Nobody had built the answer yet.
          </p>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 48 }}>
          {requests.map((q, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <a href={q.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <div style={{
                  border: `1px solid ${BORDER}`, borderRadius: 12, padding: '24px 26px',
                  background: BG, height: '100%', display: 'flex', flexDirection: 'column',
                  transition: 'border-color 0.15s, box-shadow 0.15s', cursor: 'pointer',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = ACCENT; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 20px rgba(37,99,235,0.08)` }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = BORDER; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none' }}
                >
                  <p style={{ fontSize: 14, color: TEXT, lineHeight: 1.7, margin: '0 0 auto', fontStyle: 'italic' }}>
                    &ldquo;{q.text}&rdquo;
                  </p>
                  <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: TEXT }}>{q.author}</span>
                      <span style={{ fontSize: 11, color: MUTED, fontFamily: MONO }}>{q.platform} ↗</span>
                    </div>
                    <span style={{
                      display: 'inline-block', fontSize: 11, fontWeight: 700, fontFamily: MONO,
                      padding: '3px 9px', borderRadius: 4, letterSpacing: '0.04em',
                      background: q.labelBg, color: q.labelColor, alignSelf: 'flex-start',
                    }}>{q.label}</span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Stat bar */}
        <Reveal delay={0.32}>
          <div style={{ marginTop: 32, padding: '28px 36px', background: '#0a0a0a', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div style={{ fontSize: 42, fontWeight: 700, color: BG, letterSpacing: '-0.04em', fontFamily: MONO }}>7 hrs/week</div>
              <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', marginTop: 6, maxWidth: 500 }}>
                average time workers spend as &ldquo;human middleware&rdquo; between disconnected AI tools
                &mdash; copying, pasting, re-explaining context that should transfer automatically
              </div>
            </div>
            <a href="https://www.techradar.com/pro/too-many-employees-are-serving-as-the-human-middleware-between-disconnected-ai-systems-new-study-claims-workers-are-spending-a-whole-day-every-week-managing-ai-tools"
              target="_blank" rel="noreferrer"
              style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: MONO, textDecoration: 'none', flexShrink: 0 }}>
              Workday Research, May 2026 &nbsp;/&nbsp; TechRadar ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Quotes ───────────────────────────────────────────────────────────────────
function Quotes() {
  const quotes = [
    {
      text: "I hate switching between ChatGPT and Claude because with every new chat I have to re-explain my project, files, and goals. It's a total waste of time.",
      author: 'Manthan Patel',
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/posts/leadgenmanthan_i-hate-switching-between-chatgpt-and-claude-activity-7383585489586388992-z3hv',
    },
    {
      text: "I spent a week tabbing between four AI chats to answer one question. Every time I switched, I had to re-explain the project: what had been tried, which ideas were rejected, what the next step was.",
      author: 'thatcooperguy',
      platform: 'DEV Community',
      url: 'https://dev.to/thatcooperguy/stop-switching-between-chatgpt-claude-and-gemini-i-automated-it-47o0',
    },
    {
      text: "None of them know what I've discussed with the others, so I end up re-explaining the same context repeatedly or copy-pasting from my Notion docs.",
      author: 'Ask HN thread',
      platform: 'Hacker News',
      url: 'https://news.ycombinator.com/item?id=46885728',
    },
    {
      text: "I was building in public about 'focus' while context-switching between 6 AI tools.",
      author: 'KP',
      platform: 'Substack — Build In Public Hub',
      url: 'https://buildinpublichub.substack.com/p/we-preach-focus-while-context-switching',
    },
    {
      text: "I use Claude, Gemini, ChatGPT, Manus and Cursor, sometimes for the same aspect of the same project. I end up spending a lot of time moving outputs between tools. This gets annoying.",
      author: 'lbdev22',
      platform: 'DEV Community',
      url: 'https://dev.to/lbdev22/ai-and-the-copy-paste-problem-1pg9',
    },
    {
      text: "Too many employees are serving as the human middleware between disconnected AI systems.",
      author: 'Daniel Pell, VP — Workday',
      platform: 'TechRadar · Workday Research',
      url: 'https://www.techradar.com/pro/too-many-employees-are-serving-as-the-human-middleware-between-disconnected-ai-systems-new-study-claims-workers-are-spending-a-whole-day-every-week-managing-ai-tools',
    },
  ]

  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}`, background: '#fafafa' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ height: 1, flex: 1, background: BORDER }} />
            <span style={{ fontSize: 11, fontFamily: MONO, color: MUTED, letterSpacing: '0.1em' }}>THE PAIN · REAL WORDS · PUBLIC POSTS</span>
            <div style={{ height: 1, flex: 1, background: BORDER }} />
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: '0 0 8px' }}>
            You&apos;re not the only one doing this.
          </h2>
          <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.6, maxWidth: 580, margin: 0 }}>
            Every word below is real. Every link goes to the original post.
          </p>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 48 }}>
          {quotes.map((q, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <a href={q.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <div style={{
                  border: `1px solid ${BORDER}`, borderRadius: 12, padding: '24px 26px',
                  background: BG, height: '100%', cursor: 'pointer',
                  transition: 'border-color 0.15s, box-shadow 0.15s',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = ACCENT; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 20px rgba(37,99,235,0.08)` }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = BORDER; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none' }}
                >
                  <div style={{ fontSize: 22, color: ACCENT, marginBottom: 14, lineHeight: 1 }}>&ldquo;</div>
                  <p style={{ fontSize: 14, color: TEXT, lineHeight: 1.7, margin: 0 }}>{q.text}</p>
                  <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: TEXT }}>{q.author}</span>
                    <span style={{ fontSize: 11, color: MUTED, fontFamily: MONO }}>{q.platform} ↗</span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Evidence ─────────────────────────────────────────────────────────────────
function Evidence() {
  const shots = [
    {
      file: '/screenshots/hn_all_request.png',
      caption: 'Hacker News — "anyone aware of a service where I could ask the same question to all 3?"',
      label: 'That\'s @all',
      w: 720, h: 480,
    },
    {
      file: '/screenshots/dev_thatcooperguy.png',
      caption: 'DEV Community — "I spent a week tabbing between four AI chats to answer one question"',
      label: 'Real dev, real pain',
      w: 681, h: 480,
    },
    {
      file: '/screenshots/dev_lbdev22.png',
      caption: 'DEV Community — "spending a lot of time moving outputs between tools. This gets annoying."',
      label: 'Every word true',
      w: 681, h: 480,
    },
    {
      file: '/screenshots/hn_polygpt.png',
      caption: 'Hacker News — PolyGPT Show HN: people commenting they\'ve been doing this manually across tabs',
      label: 'Demand confirmed',
      w: 720, h: 217,
    },
  ]

  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ height: 1, flex: 1, background: BORDER }} />
            <span style={{ fontSize: 11, fontFamily: MONO, color: MUTED, letterSpacing: '0.1em' }}>SCREENSHOT EVIDENCE · REAL POSTS · NAMES BLURRED</span>
            <div style={{ height: 1, flex: 1, background: BORDER }} />
          </div>
          <h2 style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: '0 0 12px' }}>
            The posts that proved the market existed.
          </h2>
          <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.6, maxWidth: 600, margin: 0 }}>
            Before the first line of Crossagent was written, these posts were already live.
            Developers asking, in public, for something no one had built yet.
          </p>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 48 }}>
          {shots.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div style={{ border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden', background: '#fafafa' }}>
                <div style={{ overflow: 'hidden', maxHeight: 280, position: 'relative' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.file}
                    alt={s.caption}
                    style={{ width: '100%', display: 'block', objectFit: 'cover', objectPosition: 'top' }}
                  />
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0, height: 48,
                    background: 'linear-gradient(transparent, #fafafa)',
                  }} />
                </div>
                <div style={{ padding: '16px 20px 20px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                  <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.55, margin: 0, flex: 1 }}>{s.caption}</p>
                  <span style={{ fontSize: 10, fontFamily: MONO, fontWeight: 700, color: ACCENT, background: ACCENT_BG, padding: '3px 8px', borderRadius: 4, flexShrink: 0, whiteSpace: 'nowrap' }}>
                    {s.label}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.32}>
          <div style={{ marginTop: 20, padding: '16px 24px', border: `1px solid ${BORDER}`, borderRadius: 10, background: BG, display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 20 }}>🔍</span>
            <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.6, margin: 0 }}>
              Author names blurred for privacy. Every screenshot links to the live original post.
              None of this was manufactured — these are public conversations that happened before Crossagent existed.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Problem ──────────────────────────────────────────────────────────────────
function Problem() {
  const tabs = [
    { name: 'Claude', color: '#da7756' },
    { name: 'ChatGPT', color: '#10a37f' },
    { name: 'Gemini', color: '#4285f4' },
    { name: 'Perplexity', color: '#20808d' },
    { name: 'Grok', color: '#1d9bf0' },
  ]
  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <h2 style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: 0 }}>
            Right now, your AIs are strangers.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p style={{ fontSize: 18, color: MUTED, marginTop: 16, maxWidth: 680, lineHeight: 1.6 }}>
            Five tabs. Five conversations. They don&apos;t talk to each other.
            They don&apos;t remember anything across sessions.
            You repeat yourself every single time.
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <div style={{ marginTop: 48 }}>
            <div style={{ display: 'flex', gap: 0, alignItems: 'flex-end', overflowX: 'auto', paddingBottom: 4 }}>
              {tabs.map((tab, i) => (
                <div key={tab.name} style={{
                  minWidth: 160, border: `1px solid ${BORDER}`, borderBottom: 'none',
                  borderRadius: '8px 8px 0 0', padding: '10px 16px',
                  background: i === 2 ? BG : '#f7f7f7', marginRight: -1,
                  position: 'relative', zIndex: i === 2 ? 2 : 1,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: tab.color }} />
                    <span style={{ fontSize: 13, color: i === 2 ? TEXT : MUTED, fontWeight: i === 2 ? 500 : 400 }}>{tab.name}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ border: `1px solid ${BORDER}`, borderRadius: '0 8px 8px 8px', padding: '32px 40px', background: '#f7f7f7' }}>
              <div style={{ fontSize: 14, color: MUTED, fontStyle: 'italic', lineHeight: 1.8 }}>
                <div style={{ marginBottom: 12, color: SUBTLE }}>You: Can you explain React Server Components?</div>
                <div style={{ color: '#4285f4', marginBottom: 24 }}>Gemini: Sure! RSCs allow you to&hellip;</div>
                <div style={{ padding: '12px 16px', background: BG, borderRadius: 8, border: `1px solid ${BORDER}`, fontSize: 13, color: MUTED }}>
                  ↗ To share this with Claude, you&apos;d have to copy it, open Claude&apos;s tab, paste it in, and start over.
                  Then do the same for ChatGPT. Then Perplexity. And none of them will remember tomorrow.
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 40 }}>
            {[
              { icon: '⟷', title: "They don't talk", body: "Each AI lives in its own bubble. What Claude knows, ChatGPT doesn't." },
              { icon: '⊘', title: "They don't remember", body: 'Close the tab, start over. Every session is day one.' },
              { icon: '⇄', title: 'You do all the work', body: "Copy, paste, switch tabs, repeat. You're the router." },
            ].map(item => (
              <div key={item.title} style={{ padding: '24px 28px', border: `1px solid ${BORDER}`, borderRadius: 10, background: BG }}>
                <div style={{ fontSize: 22, marginBottom: 12 }}>{item.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: TEXT, marginBottom: 8 }}>{item.title}</div>
                <div style={{ fontSize: 14, color: MUTED, lineHeight: 1.6 }}>{item.body}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Fix ──────────────────────────────────────────────────────────────────────
function Fix() {
  const steps = [
    { step: '01', title: 'You type @claude inside ChatGPT', body: 'The extension intercepts it before ChatGPT even sees it. No tab switching. You stay exactly where you are.' },
    { step: '02', title: 'Claude gets the message natively', body: "The extension finds your Claude tab, types the message in using Claude's own input system, and waits for the real response." },
    { step: '03', title: 'The answer appears in your sidebar', body: 'Claude\'s actual response shows up instantly in the Crossagent panel, labelled "native claude" — the real thing, not a simulation.' },
    { step: '04', title: 'Type @all and they all answer', body: 'Seven AIs answer simultaneously. Their responses are synthesized into one final answer by Claude. One question, seven perspectives.' },
  ]
  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <h2 style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: 0 }}>
            Crossagent fixes all three.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p style={{ fontSize: 18, color: MUTED, marginTop: 16, maxWidth: 600, lineHeight: 1.6 }}>
            A Chrome extension that sits inside every AI tab and routes your @mentions in real time.
            No API key. Uses your own logged-in accounts.
          </p>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2, marginTop: 48, border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden' }}>
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.07}>
              <div style={{ padding: '36px 40px', background: i % 2 === 0 ? BG : '#fafafa', borderRight: i % 2 === 0 ? `1px solid ${BORDER}` : 'none', borderBottom: i < 2 ? `1px solid ${BORDER}` : 'none', height: '100%' }}>
                <div style={{ fontFamily: MONO, fontSize: 11, color: ACCENT, fontWeight: 600, marginBottom: 14 }}>{s.step}</div>
                <div style={{ fontSize: 18, fontWeight: 600, color: TEXT, marginBottom: 10, lineHeight: 1.3 }}>{s.title}</div>
                <div style={{ fontSize: 15, color: MUTED, lineHeight: 1.65 }}>{s.body}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Video Demo ───────────────────────────────────────────────────────────────
function VideoDemo() {
  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}`, background: '#fafafa' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontSize: 11, fontFamily: MONO, color: MUTED, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
              See it in action
            </div>
            <h2 style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: '0 0 14px' }}>
              One minute. Seven AIs. Zero tab switching.
            </h2>
            <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.6, maxWidth: 520, margin: '0 auto' }}>
              Watch how @mention routing, @all broadcast, and Engram memory work together in a real session.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{
            position: 'relative', margin: '0 auto', maxWidth: 960,
            borderRadius: 14, overflow: 'hidden',
            boxShadow: '0 4px 0 rgba(0,0,0,0.08), 0 32px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.08)',
            background: '#ebebea',
          }}>
            {/* Browser chrome */}
            <div style={{ height: 36, background: '#ebebea', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 7, flexShrink: 0 }}>
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#ff5f57' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#febc2e' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#28c840' }} />
              <div style={{ flex: 1, margin: '0 12px', height: 22, background: '#d9d9d7', borderRadius: 4, display: 'flex', alignItems: 'center', padding: '0 10px' }}>
                <span style={{ fontSize: 11, color: '#888', fontFamily: MONO }}>chat.openai.com</span>
              </div>
            </div>
            <video
              src="/demo.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: '100%', display: 'block', aspectRatio: '16/9' }}
            />
          </div>
        </Reveal>
        <Reveal delay={0.18}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 36 }}>
            {[
              { label: '@claude inside ChatGPT', t: '0:17' },
              { label: '@all broadcast', t: '0:32' },
              { label: 'Engram memory recall', t: '0:51' },
            ].map(m => (
              <div key={m.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: MONO, fontSize: 12, color: ACCENT, marginBottom: 4 }}>{m.t}</div>
                <div style={{ fontSize: 13, color: MUTED }}>{m.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Technical ────────────────────────────────────────────────────────────────
function Technical() {
  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}`, background: '#fafafa' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <div style={{ display: 'inline-block', padding: '3px 10px', background: ACCENT_BG, borderRadius: 4, fontSize: 11, fontFamily: MONO, color: ACCENT, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 16 }}>
            FOR DEVELOPERS
          </div>
          <h2 style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: '0 0 12px' }}>
            How the routing actually works.
          </h2>
          <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.6, maxWidth: 600, margin: 0 }}>
            No black box. Here is exactly what happens when you type @claude inside ChatGPT.
          </p>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginTop: 56 }}>
          {/* Native path */}
          <Reveal delay={0.08}>
            <div>
              <div style={{ fontFamily: MONO, fontSize: 11, color: ACCENT, fontWeight: 600, letterSpacing: '0.08em', marginBottom: 16 }}>PATH A — NATIVE (DEFAULT · ALWAYS FREE)</div>
              {[
                ['01', 'keydown capture', 'Window-level listener fires at capture phase — before React handlers — and detects the @mention.'],
                ['02', 'tab lookup', 'background.js queries open tabs for claude.ai/* via the Chrome tabs API. Zero network calls.'],
                ['03', 'DOM injection', 'content.js in the Claude tab injects your message using execCommand("insertText") + synthetic InputEvent.'],
                ['04', 'response polling', 'MutationObserver watches for [data-testid="assistant-message"]. Polls textContent every 200ms until stable for ~1s.'],
                ['05', 'panel render', 'Final text returned to originating tab. Rendered in the Crossagent sidebar, labelled "native claude".'],
              ].map(([n, label, body]) => (
                <div key={n} style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
                  <div style={{ fontFamily: MONO, fontSize: 11, color: 'rgba(37,99,235,0.5)', flexShrink: 0, paddingTop: 2 }}>{n}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: TEXT, fontFamily: MONO, marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{body}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 8, padding: '12px 16px', background: '#f0fdf4', borderRadius: 8, border: '1px solid #bbf7d0', fontSize: 12, color: '#15803d', fontFamily: MONO }}>
                Your HTTPS connection to Claude is never touched. Audit it in Chrome DevTools.
              </div>
            </div>
          </Reveal>

          {/* Features */}
          <Reveal delay={0.12}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                {
                  title: '@all broadcast',
                  body: 'Fires Promise.allSettled() across all 7 native agents simultaneously. Claude is called natively with a synthesis prompt once responses arrive.',
                  tag: '7 agents',
                },
                {
                  title: 'Engram memory layer',
                  body: 'Fire-and-forget POST /memory/store after every exchange. GET /memory/search?q= retrieves up to 5 semantically relevant past memories, prepended as context.',
                  tag: '3 memory types',
                },
                {
                  title: 'Auto-chain',
                  body: 'If any agent response begins with @claude: ... Crossagent forwards it automatically. Hard depth limit of 1 prevents infinite loops.',
                  tag: 'depth limit: 1',
                },
                {
                  title: 'Agent roles',
                  body: 'Assign Writer, Coder, Researcher, Analyst, Summarizer, or Translator to each agent. Role is injected as context before every message.',
                  tag: '6 roles per agent',
                },
                {
                  title: 'Natural language relay',
                  body: '"tell ChatGPT to write me a poem" — no @mention needed. Pattern: tell/ask/have/get [agent] (to) [message].',
                  tag: 'NL routing',
                },
              ].map(f => (
                <div key={f.title} style={{ padding: '20px 22px', border: `1px solid ${BORDER}`, borderRadius: 10, background: BG }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: TEXT }}>{f.title}</div>
                    <div style={{ fontSize: 10, fontFamily: MONO, color: MUTED, padding: '2px 7px', background: '#f5f5f5', borderRadius: 4 }}>{f.tag}</div>
                  </div>
                  <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{f.body}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Path B */}
        <Reveal delay={0.2}>
          <div style={{ marginTop: 32, padding: '20px 24px', border: `1px solid ${BORDER}`, borderRadius: 10, background: BG, display: 'flex', gap: 20, alignItems: 'flex-start' }}>
            <div style={{ fontFamily: MONO, fontSize: 11, color: MUTED, fontWeight: 600, letterSpacing: '0.08em', flexShrink: 0, paddingTop: 2 }}>PATH B</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: TEXT, marginBottom: 6 }}>API relay — fallback only</div>
              <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>
                Used when a tab is not open and no conversation URL is saved, or for agents without a native web UI (e.g. Groq).
                Routes through the Railway backend. Counts against the 200-call/month free limit. Has a 25-second timeout with AbortController.
                <span style={{ color: TEXT }}> Native routing never counts and has no limit.</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Memory ───────────────────────────────────────────────────────────────────
function Memory() {
  return (
    <section style={{ borderTop: `1px solid ${BORDER}` }}>
      <div style={{ background: '#0a0a0a', padding: '18px 32px', textAlign: 'center' }}>
        <span style={{ fontSize: 11, fontFamily: MONO, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
          ◯ &nbsp; Engram &mdash; shared memory across all 7 AIs &nbsp; &middot; &nbsp; The only extension that does this
        </span>
      </div>
      <div style={{ padding: '80px 32px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
        <div>
          <Reveal>
            <h2 style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: 0 }}>
              Come back five hours later.<br />They remember.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p style={{ fontSize: 17, color: MUTED, marginTop: 20, lineHeight: 1.7 }}>
              Every conversation you have across all AI platforms gets distilled into facts
              and stored in your personal memory layer — <strong style={{ color: TEXT }}>Engram</strong>.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p style={{ fontSize: 17, color: MUTED, marginTop: 16, lineHeight: 1.7 }}>
              Next week, you open ChatGPT and tag Claude. Claude already knows you&apos;re a
              software engineer in Boston who prefers TypeScript. You never told it again.
              It just knows.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
              {[
                { label: 'fact', desc: 'Who you are, where you work, what you build.' },
                { label: 'preference', desc: 'How you like things written, formatted, structured.' },
                { label: 'episode', desc: 'What you were working on, decisions made, context built.' },
              ].map(m => (
                <div key={m.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <span style={{
                    fontSize: 10, padding: '2px 7px', borderRadius: 4, fontWeight: 600, flexShrink: 0, marginTop: 2,
                    background: m.label === 'fact' ? '#e8f0fe' : m.label === 'preference' ? '#fce8e6' : '#e6f4ea',
                    color: m.label === 'fact' ? '#1a56db' : m.label === 'preference' ? '#c5221f' : '#137333',
                  }}>{m.label}</span>
                  <div style={{ fontSize: 14, color: MUTED, lineHeight: 1.5 }}>{m.desc}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.26}>
            <p style={{ fontSize: 14, color: MUTED, marginTop: 20, lineHeight: 1.6 }}>
              Your memory. Portable across every AI. Fully deletable anytime — one click per card, or wipe everything.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div style={{ border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: TEXT }}>Your memory</span>
              <span style={{ fontSize: 11, padding: '3px 8px', background: TEXT, color: BG, borderRadius: 4, fontFamily: MONO }}>ENGRAM</span>
            </div>
            {[
              { type: 'fact',       content: 'User is a software engineer based in Boston.',                 via: 'ChatGPT → Claude' },
              { type: 'preference', content: 'User prefers TypeScript over JavaScript.',                    via: 'Claude → Gemini' },
              { type: 'preference', content: 'User works best with dark mode enabled.',                    via: 'ChatGPT → Groq' },
              { type: 'episode',    content: 'User is building a Chrome extension for cross-AI routing.',  via: 'Gemini → Claude' },
              { type: 'fact',       content: "User's project backend runs on Railway with pgvector.",      via: 'Claude → ChatGPT' },
            ].map((m, i) => (
              <div key={i} style={{ padding: '14px 20px', borderBottom: i < 4 ? `1px solid ${BORDER}` : 'none', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <span style={{
                  fontSize: 10, padding: '2px 7px', borderRadius: 4, fontWeight: 600, flexShrink: 0, marginTop: 2,
                  background: m.type === 'fact' ? '#e8f0fe' : m.type === 'preference' ? '#fce8e6' : '#e6f4ea',
                  color: m.type === 'fact' ? '#1a56db' : m.type === 'preference' ? '#c5221f' : '#137333',
                }}>{m.type}</span>
                <div>
                  <div style={{ fontSize: 13, color: TEXT, lineHeight: 1.5 }}>{m.content}</div>
                  <div style={{ fontSize: 11, color: MUTED, marginTop: 3 }}>{m.via}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      </div>
    </section>
  )
}

// ─── Privacy ──────────────────────────────────────────────────────────────────
function Privacy() {
  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}`, background: '#fafafa' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <h2 style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: '0 0 12px' }}>
            Privacy-by-architecture.
          </h2>
          <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.6, maxWidth: 620, margin: 0 }}>
            On the native path, your messages never touch our servers. Crossagent routes through your
            browser&apos;s existing authenticated sessions — the same request your keyboard would have sent.
          </p>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, marginTop: 48, border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden' }}>
          {[
            {
              icon: '◯',
              title: 'Native path: zero server touch',
              body: "Your HTTPS connection to Claude, ChatGPT, or Gemini is never intercepted. We interact with the AI's own input element — the same DOM APIs available in your browser's dev console.",
            },
            {
              icon: '◈',
              title: 'Memory: random ID, no PII required',
              body: "Each user gets a random client-generated ID (ca_ prefix). No email, no name, no account required to use the memory layer. Delete any individual memory or wipe everything in one click.",
            },
            {
              icon: '⬡',
              title: 'Self-hostable backend',
              body: 'The backend URL is configurable in the extension popup. Point it at your own Railway, Render, or Fly.io deployment. The backend source is MIT licensed.',
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div style={{ padding: '36px 32px', background: BG, borderRight: i < 2 ? `1px solid ${BORDER}` : 'none', height: '100%' }}>
                <div style={{ fontSize: 20, color: ACCENT, marginBottom: 14 }}>{item.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: TEXT, marginBottom: 10 }}>{item.title}</div>
                <div style={{ fontSize: 14, color: MUTED, lineHeight: 1.65 }}>{item.body}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.24}>
          <div style={{ marginTop: 20, padding: '16px 24px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, fontSize: 13, color: '#15803d', fontFamily: MONO }}>
            Disable your internet connection and @mention an AI you have open in a tab. It still works. That&apos;s how you know the native path is real.
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Roadmap ──────────────────────────────────────────────────────────────────
function Roadmap() {
  const versions = [
    {
      version: 'v1',
      label: 'Shipped',
      date: 'Early 2026',
      items: ['ChatGPT, Claude, Gemini support', '@mention routing via content script', 'No backend — fully local'],
    },
    {
      version: 'v2',
      label: 'Current',
      date: 'v2.4.0 — Oct 2026',
      current: true,
      items: [
        '7 platforms: + Perplexity, Grok, Mistral, Copilot',
        'Engram memory layer (facts, preferences, episodes)',
        '@all broadcast with Claude synthesis',
        'Agent Roles tab (6 roles per agent)',
        'Auto-chain: agents routing to agents',
        'Natural language relay',
        'Cross-tab native routing via service worker',
        'Session persistence (60 messages)',
        'First-run onboarding overlay',
        'Pro tier + web dashboard',
      ],
    },
    {
      version: 'v3',
      label: 'Roadmap',
      date: 'Coming 2027',
      items: [
        'Engram v2: semantic chunking + reranking',
        'Shared workspaces: invite collaborators to a multi-agent thread',
        'Web app: run Crossagent without the extension',
        'Crossagent API: embed the routing layer in your own products',
        'Team memory: org-level facts shared across all team members',
        'Agent scheduling: ask Perplexity every morning, get a digest',
        'SOC 2 Type II certification',
      ],
    },
  ]

  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <h2 style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: '0 0 12px' }}>
            Where we&apos;re going.
          </h2>
          <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.6, maxWidth: 560, margin: 0 }}>
            We shipped the routing layer. We&apos;re building the platform.
          </p>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 48 }}>
          {versions.map((v, i) => (
            <Reveal key={v.version} delay={i * 0.08}>
              <div style={{
                border: v.current ? `2px solid ${TEXT}` : `1px solid ${BORDER}`,
                borderRadius: 12, padding: '28px 28px', background: v.current ? TEXT : BG, height: '100%',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700, color: v.current ? BG : TEXT }}>{v.version}</span>
                  <span style={{
                    fontSize: 10, padding: '3px 8px', borderRadius: 4, fontWeight: 600,
                    background: v.current ? 'rgba(255,255,255,0.15)' : v.label === 'Shipped' ? '#e6f4ea' : ACCENT_BG,
                    color: v.current ? BG : v.label === 'Shipped' ? '#137333' : ACCENT,
                    fontFamily: MONO,
                  }}>{v.label}</span>
                </div>
                <div style={{ fontSize: 12, color: v.current ? 'rgba(255,255,255,0.4)' : MUTED, fontFamily: MONO, marginBottom: 20 }}>{v.date}</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {v.items.map(item => (
                    <li key={item} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, color: v.current ? 'rgba(255,255,255,0.8)' : MUTED, lineHeight: 1.5 }}>
                      <span style={{ color: v.current ? 'rgba(255,255,255,0.3)' : BORDER, flexShrink: 0 }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Manifesto ────────────────────────────────────────────────────────────────
function Manifesto() {
  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}`, background: '#fafafa' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
        <Reveal>
          <div style={{ fontSize: 11, fontFamily: MONO, color: MUTED, letterSpacing: '0.1em', marginBottom: 24 }}>BUILT FOR THE MULTI-AI ERA</div>
          <blockquote style={{ fontSize: 22, lineHeight: 1.65, color: TEXT, fontWeight: 400, margin: 0, fontStyle: 'italic' }}>
            &ldquo;We didn&apos;t build Crossagent because the AIs weren&apos;t good enough.
            We built it because the best way to use them is still to paste text between browser tabs.
            ChatGPT for code, Claude for writing, Perplexity for research, Gemini for Google data —
            you&apos;re already doing this. You&apos;re just doing it by hand.
            Crossagent is the protocol layer that connects them: one @mention and your message
            is in another AI&apos;s context, natively, through your own account. No API tax.
            No extra subscription. No data handed to a middleman. Just the multi-AI workflow
            you&apos;ve already invented, finally automated.&rdquo;
          </blockquote>
          <div style={{ marginTop: 28, fontSize: 13, color: MUTED }}>— Crossagent · Boston, 2026</div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Setup ────────────────────────────────────────────────────────────────────
function HowSimple() {
  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
        <Reveal>
          <h2 style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: 0 }}>
            It takes 30 seconds to set up.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p style={{ fontSize: 17, color: MUTED, marginTop: 16, lineHeight: 1.6 }}>
            No API key. No config. No new account for each AI. You already have ChatGPT, Claude, Gemini open.
            Crossagent just connects them.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, marginTop: 48, border: `1px solid ${BORDER}`, borderRadius: 10, overflow: 'hidden' }}>
            {[
              { n: '1', label: 'Install', body: 'Add the Chrome extension. One click.' },
              { n: '2', label: 'Open your AIs', body: 'Have Claude, ChatGPT, Gemini open in tabs as usual.' },
              { n: '3', label: 'Type @mention', body: "Tag any AI from inside any other AI. That's it." },
            ].map((s, i) => (
              <div key={s.n} style={{ padding: '36px 28px', background: BG, borderRight: i < 2 ? `1px solid ${BORDER}` : 'none' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: TEXT, color: BG, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, margin: '0 auto 16px' }}>{s.n}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: TEXT, marginBottom: 8 }}>{s.label}</div>
                <div style={{ fontSize: 14, color: MUTED, lineHeight: 1.6 }}>{s.body}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  const { isSignedIn } = useAuth()
  return (
    <section style={{ padding: '100px 32px', textAlign: 'center', borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <Reveal>
          <h2 style={{ fontSize: 48, fontWeight: 600, letterSpacing: '-0.025em', color: TEXT, margin: 0, lineHeight: 1.1 }}>
            Your AIs.<br />Finally talking.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p style={{ fontSize: 18, color: MUTED, marginTop: 20, lineHeight: 1.6 }}>
            Install the extension. Open Claude and ChatGPT. Type <span style={{ fontFamily: MONO, color: TEXT }}>@claude</span> inside ChatGPT. Watch it work.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <a href={CWS_URL} target="_blank" rel="noreferrer"
              style={{ background: TEXT, color: BG, padding: '15px 28px', borderRadius: 9, fontSize: 16, fontWeight: 500, textDecoration: 'none' }}>
              Add to Chrome — it&apos;s free →
            </a>
            <div style={{ fontSize: 13, color: MUTED }}>
              {isSignedIn ? (
                <Link href="/dashboard" style={{ color: MUTED, textDecoration: 'underline' }}>Open your dashboard →</Link>
              ) : (
                <SignInButton>
                  <button style={{ background: 'transparent', border: 'none', color: MUTED, textDecoration: 'underline', cursor: 'pointer', fontSize: 13, fontFamily: SANS }}>
                    Sign in to enable memory →
                  </button>
                </SignInButton>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${BORDER}`, padding: '40px 32px 28px', background: BG }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40 }}>
        <div>
          <div style={{ fontFamily: MONO, fontSize: 15, fontWeight: 500, color: TEXT, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: ACCENT }}>◈</span>
            crossagent.si
          </div>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 10, maxWidth: 240, lineHeight: 1.6 }}>
            The protocol layer connecting your AIs.
          </div>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 10 }}>Boston, MA</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 16 }}>
            {[
              { label: 'X', href: 'https://x.com/crossagentsi' },
              { label: 'GitHub', href: 'https://github.com/TanmaySangam18' },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                style={{ fontSize: 13, color: MUTED, textDecoration: 'none' }}>{l.label} ↗</a>
            ))}
          </div>
        </div>
        {[
          {
            title: 'Product',
            links: [
              { label: 'Extension', href: CWS_URL, ext: true },
              { label: 'Dashboard', href: '/dashboard' },
              { label: 'Pricing', href: '/pricing' },
              { label: 'Changelog', href: '/changelog' },
            ],
          },
          {
            title: 'Developers',
            links: [
              { label: 'Architecture', href: '#technical' },
              { label: 'GitHub ↗', href: 'https://github.com/TanmaySangam18', ext: true },
              { label: 'Status', href: '#' },
            ],
          },
          {
            title: 'Company',
            links: [
              { label: 'Privacy', href: '/privacy' },
              { label: 'Terms', href: '/privacy' },
            ],
          },
        ].map(col => (
          <div key={col.title}>
            <div style={{ fontSize: 12, fontWeight: 600, color: TEXT, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{col.title}</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0' }}>
              {col.links.map(l => (
                <li key={l.label} style={{ marginBottom: 8 }}>
                  {'ext' in l && l.ext
                    ? <a href={l.href} target="_blank" rel="noreferrer" style={{ color: SUBTLE, textDecoration: 'none', fontSize: 13 }}>{l.label}</a>
                    : <Link href={l.href} style={{ color: SUBTLE, textDecoration: 'none', fontSize: 13 }}>{l.label}</Link>
                  }
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: 1100, margin: '28px auto 0', paddingTop: 20, borderTop: `1px solid ${BORDER}`, display: 'flex', justifyContent: 'space-between', fontSize: 12, color: MUTED, flexWrap: 'wrap', gap: 12 }}>
        <div>© 2026 crossagent.si</div>
        <div style={{ display: 'flex', gap: 18 }}>
          <Link href="/privacy" style={{ color: MUTED, textDecoration: 'none' }}>Privacy</Link>
          <Link href="/privacy" style={{ color: MUTED, textDecoration: 'none' }}>Terms</Link>
        </div>
      </div>
    </footer>
  )
}

function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return <motion.div style={{ position: 'fixed', top: 0, left: 0, height: 2, background: ACCENT, zIndex: 100, width }} />
}

export default function Page() {
  return (
    <main style={{ background: BG, color: TEXT, fontFamily: SANS, minHeight: '100vh' }}>
      <ScrollBar />
      <Nav />
      <Hero />
      <ProofBar />
      <ThreeHooks />
      <Memory />
      <Quotes />
      <Problem />
      <Fix />
      <VideoDemo />
      <Technical />
      <Privacy />
      <Roadmap />
      <Manifesto />
      <HowSimple />
      <CTA />
      <Footer />
    </main>
  )
}
