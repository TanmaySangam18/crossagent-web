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
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: TEXT, fontFamily: MONO, fontSize: 15, fontWeight: 600 }}>
          <span style={{ color: ACCENT, fontSize: 16 }}>◈</span>
          crossagent.si
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <a href="https://github.com/TanmaySangam18/crossagent-extension" target="_blank" rel="noreferrer"
            style={{ color: SUBTLE, textDecoration: 'none', fontSize: 14, fontFamily: SANS }}>GitHub</a>
          <Link href="/dashboard" style={{ color: SUBTLE, textDecoration: 'none', fontSize: 14, fontFamily: SANS }}>Dashboard</Link>
          <a href={CWS_URL} target="_blank" rel="noreferrer"
            style={{ background: TEXT, color: BG, padding: '8px 18px', borderRadius: 7, fontSize: 14, fontWeight: 500, textDecoration: 'none', letterSpacing: '-0.01em' }}>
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
    <div style={{ width: 340, borderRadius: 16, background: '#18181b', color: '#f4f4f5', fontFamily: SANS, fontSize: 13, boxShadow: '0 32px 80px rgba(0,0,0,0.22)', overflow: 'hidden', border: '1px solid #2a2a2e' }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #2a2a2e', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: 'linear-gradient(135deg,#da7756,#4285f4)' }} />
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>CROSSAGENT.SI</span>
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
    <section style={{ padding: '96px 32px 72px', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 72, alignItems: 'center' }}>
        <div>
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px', border: `1px solid ${BORDER}`, borderRadius: 999, fontSize: 12, fontFamily: MONO, color: SUBTLE, marginBottom: 32 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
              v2.4.0 — 7 AI platforms connected
            </div>
          </Reveal>
          <Reveal delay={0.04}>
            <h1 style={{ fontSize: 62, lineHeight: 1.02, letterSpacing: '-0.03em', fontWeight: 700, color: TEXT, margin: 0 }}>
              One tab.<br />All your AIs.<br />One memory.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ fontSize: 19, color: MUTED, marginTop: 26, lineHeight: 1.65, maxWidth: 520 }}>
              Type <span style={{ fontFamily: MONO, color: TEXT, fontSize: 16 }}>@claude</span>, <span style={{ fontFamily: MONO, color: TEXT, fontSize: 16 }}>@gemini</span>, or <span style={{ fontFamily: MONO, color: TEXT, fontSize: 16 }}>@all</span> inside any AI chat.
              Every AI responds in a sidebar — right where you are.
              No tab switching. No repeating yourself. No API key.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 36 }}>
              <a href={CWS_URL} target="_blank" rel="noreferrer"
                style={{ background: TEXT, color: BG, padding: '14px 24px', borderRadius: 9, fontSize: 15, fontWeight: 600, textDecoration: 'none', letterSpacing: '-0.01em' }}>
                Add to Chrome — it&apos;s free →
              </a>
              <Link href="/dashboard" style={{ color: SUBTLE, fontSize: 14, textDecoration: 'none' }}>
                Open dashboard ↗
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.22}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 28, flexWrap: 'wrap' }}>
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
    { value: '7', label: 'AI platforms' },
    { value: '0', label: 'API keys needed' },
    { value: '< 300ms', label: 'routing overhead' },
    { value: '100%', label: 'native, free path' },
  ]
  return (
    <section style={{ borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}`, background: '#fafafa' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {stats.map((s, i) => (
          <div key={s.label} style={{ padding: '32px 24px', borderRight: i < 3 ? `1px solid ${BORDER}` : 'none', textAlign: 'center' }}>
            <div style={{ fontSize: 34, fontWeight: 700, color: TEXT, letterSpacing: '-0.03em', fontFamily: MONO }}>{s.value}</div>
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
      headline: 'Your AIs remember you.',
      body: "Every cross-AI conversation is distilled into facts, preferences, and episodes — stored in Engram, recalled across every session and every platform. Switch from ChatGPT to Claude mid-project and pick up exactly where you left off.",
    },
  ]
  return (
    <section style={{ borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '88px 32px' }}>
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <p style={{ fontSize: 12, fontFamily: MONO, color: ACCENT, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 12px' }}>Why Crossagent</p>
            <h2 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.028em', color: TEXT, margin: 0 }}>Three things nobody else does.</h2>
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

// ─── Video Demo ───────────────────────────────────────────────────────────────
function VideoDemo() {
  return (
    <section style={{ padding: '88px 32px', borderTop: `1px solid ${BORDER}`, background: '#fafafa' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div style={{ fontSize: 11, fontFamily: MONO, color: MUTED, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
              See it in action
            </div>
            <h2 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.028em', color: TEXT, margin: '0 0 16px' }}>
              One minute. Seven AIs. Zero tab switching.
            </h2>
            <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.6, maxWidth: 480, margin: '0 auto' }}>
              @mention routing, @all broadcast, and Engram memory — live in a real session.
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
            <div style={{ height: 36, background: '#ebebea', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 7, flexShrink: 0 }}>
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#ff5f57' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#febc2e' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#28c840' }} />
              <div style={{ flex: 1, margin: '0 12px', height: 22, background: '#d9d9d7', borderRadius: 4, display: 'flex', alignItems: 'center', padding: '0 10px' }}>
                <span style={{ fontSize: 11, color: '#888', fontFamily: MONO }}>chat.openai.com</span>
              </div>
            </div>
            <video src="/demo.mp4" autoPlay muted loop playsInline style={{ width: '100%', display: 'block', aspectRatio: '16/9' }} />
          </div>
        </Reveal>
        <Reveal delay={0.18}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 36 }}>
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

// ─── Social Proof ─────────────────────────────────────────────────────────────
function SocialProof() {
  const quotes = [
    {
      text: "anyone aware of a service where I could plugin my api keys...and it asks the same question to all 3?",
      author: 'gtech1',
      platform: 'Hacker News',
      url: 'https://news.ycombinator.com/item?id=44549209',
      label: "That's @all.",
      labelColor: '#15803d',
      labelBg: '#dcfce7',
    },
    {
      text: "I regularly run ChatGPT and Claude side-by-side. I am souring on Anthropic based on my recent experiences. What is the point of an AI tool if I have to manually click 3-4x to have it complete my task?",
      author: 'Gergely Orosz (@GergelyOrosz)',
      platform: 'X / Twitter — The Pragmatic Engineer',
      url: 'https://x.com/GergelyOrosz/status/2048033730317390007',
      label: "That's the problem.",
      labelColor: '#92400e',
      labelBg: '#fef3c7',
    },
    {
      text: "I was the copy-paste middleman between AI models. I'd ask ChatGPT a question, copy the answer, paste it into Claude for a second opinion, then check with Gemini.",
      author: 'unioney',
      platform: 'DEV Community',
      url: 'https://dev.to/unioney/what-happens-when-you-put-multiple-ai-models-in-the-same-real-time-conversation-36ad',
      label: "That's you, before Crossagent.",
      labelColor: '#b45309',
      labelBg: '#fef3c7',
    },
  ]

  return (
    <section style={{ padding: '88px 32px', borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Reveal>
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 12, fontFamily: MONO, color: ACCENT, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 12px' }}>People asked for this</p>
            <h2 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.028em', color: TEXT, margin: '0 0 14px' }}>
              Before Crossagent, people were already looking for it.
            </h2>
            <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.6, maxWidth: 560, margin: 0 }}>
              On Reddit, HN, LinkedIn, Twitter — asking the same question in different words. Nobody had built the answer yet.
            </p>
          </div>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 48 }}>
          {quotes.map((q, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <a href={q.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <div style={{
                  border: `1px solid ${BORDER}`, borderRadius: 12, padding: '28px', background: BG,
                  height: '100%', display: 'flex', flexDirection: 'column',
                  transition: 'border-color 0.15s, box-shadow 0.15s', cursor: 'pointer',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = ACCENT; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 20px rgba(37,99,235,0.08)` }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = BORDER; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none' }}
                >
                  <p style={{ fontSize: 14.5, color: TEXT, lineHeight: 1.7, margin: '0 0 auto', fontStyle: 'italic' }}>
                    &ldquo;{q.text}&rdquo;
                  </p>
                  <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: TEXT, display: 'block' }}>{q.author}</span>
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

        <Reveal delay={0.28}>
          <div style={{ marginTop: 24, padding: '28px 36px', background: '#0a0a0a', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div style={{ fontSize: 44, fontWeight: 700, color: BG, letterSpacing: '-0.04em', fontFamily: MONO }}>7 hrs/week</div>
              <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', marginTop: 6, maxWidth: 480 }}>
                average time workers spend as &ldquo;human middleware&rdquo; between disconnected AI tools &mdash; copying, pasting, re-explaining context
              </div>
            </div>
            <a href="https://www.techradar.com/pro/too-many-employees-are-serving-as-the-human-middleware-between-disconnected-ai-systems-new-study-claims-workers-are-spending-a-whole-day-every-week-managing-ai-tools"
              target="_blank" rel="noreferrer"
              style={{ fontSize: 11, color: 'rgba(255,255,255,0.28)', fontFamily: MONO, textDecoration: 'none', flexShrink: 0 }}>
              Workday Research, May 2026 &nbsp;/&nbsp; TechRadar ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Setup ────────────────────────────────────────────────────────────────────
function HowSimple() {
  return (
    <section style={{ padding: '88px 32px', borderTop: `1px solid ${BORDER}`, background: '#fafafa' }}>
      <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
        <Reveal>
          <h2 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.028em', color: TEXT, margin: 0 }}>
            Up in 30 seconds.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p style={{ fontSize: 17, color: MUTED, marginTop: 16, lineHeight: 1.6 }}>
            No API key. No config. No new account for each AI. You already have the tabs open.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, marginTop: 48, border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden' }}>
            {[
              { n: '1', label: 'Install', body: 'Add the Chrome extension. One click, no config.' },
              { n: '2', label: 'Open your AIs', body: 'Have Claude, ChatGPT, Gemini open in tabs as usual.' },
              { n: '3', label: 'Type @mention', body: "Tag any AI from inside any other AI. That's it." },
            ].map((s, i) => (
              <div key={s.n} style={{ padding: '40px 28px', background: BG, borderRight: i < 2 ? `1px solid ${BORDER}` : 'none' }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: TEXT, color: BG, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, margin: '0 auto 18px' }}>{s.n}</div>
                <div style={{ fontSize: 17, fontWeight: 600, color: TEXT, marginBottom: 8 }}>{s.label}</div>
                <div style={{ fontSize: 14, color: MUTED, lineHeight: 1.65 }}>{s.body}</div>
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
    <section style={{ padding: '112px 32px', textAlign: 'center', borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <Reveal>
          <h2 style={{ fontSize: 52, fontWeight: 700, letterSpacing: '-0.03em', color: TEXT, margin: 0, lineHeight: 1.05 }}>
            Your AIs.<br />Finally talking.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p style={{ fontSize: 18, color: MUTED, marginTop: 22, lineHeight: 1.65 }}>
            Install. Open Claude and ChatGPT. Type <span style={{ fontFamily: MONO, color: TEXT }}>@claude</span> inside ChatGPT. Watch it work.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <a href={CWS_URL} target="_blank" rel="noreferrer"
              style={{ background: TEXT, color: BG, padding: '16px 32px', borderRadius: 10, fontSize: 16, fontWeight: 600, textDecoration: 'none', letterSpacing: '-0.01em' }}>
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
    <footer style={{ borderTop: `1px solid ${BORDER}`, padding: '40px 32px 32px', background: '#fafafa' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 32 }}>
        <div>
          <div style={{ fontFamily: MONO, fontSize: 15, fontWeight: 600, color: TEXT, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: ACCENT }}>◈</span>
            crossagent.si
          </div>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 8, maxWidth: 240, lineHeight: 1.6 }}>
            The protocol layer connecting your AIs.
          </div>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 6 }}>Boston, MA &middot; 2026</div>
          <div style={{ display: 'flex', gap: 16, marginTop: 14 }}>
            {[
              { label: 'X / Twitter', href: 'https://x.com/crossagentsi' },
              { label: 'GitHub', href: 'https://github.com/TanmaySangam18' },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                style={{ fontSize: 13, color: MUTED, textDecoration: 'none' }}>{l.label} ↗</a>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 48 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: TEXT, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>Product</div>
            {[
              { label: 'Extension', href: CWS_URL, ext: true },
              { label: 'Dashboard', href: '/dashboard' },
              { label: 'Changelog', href: '/changelog' },
            ].map(l => (
              <div key={l.label} style={{ marginBottom: 8 }}>
                {'ext' in l && l.ext
                  ? <a href={l.href} target="_blank" rel="noreferrer" style={{ color: SUBTLE, textDecoration: 'none', fontSize: 13 }}>{l.label}</a>
                  : <Link href={l.href} style={{ color: SUBTLE, textDecoration: 'none', fontSize: 13 }}>{l.label}</Link>
                }
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: TEXT, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>Legal</div>
            {[
              { label: 'Privacy', href: '/privacy' },
              { label: 'Terms', href: '/privacy' },
            ].map(l => (
              <div key={l.label} style={{ marginBottom: 8 }}>
                <Link href={l.href} style={{ color: SUBTLE, textDecoration: 'none', fontSize: 13 }}>{l.label}</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: '24px auto 0', paddingTop: 20, borderTop: `1px solid ${BORDER}`, display: 'flex', justifyContent: 'space-between', fontSize: 12, color: MUTED, flexWrap: 'wrap', gap: 12 }}>
        <div>© 2026 crossagent.si</div>
        <div style={{ fontFamily: MONO, fontSize: 11, color: '#bbb' }}>v2.4.0</div>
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
      <VideoDemo />
      <SocialProof />
      <HowSimple />
      <CTA />
      <Footer />
    </main>
  )
}
