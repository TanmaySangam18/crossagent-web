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
const MONO = '"SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Helvetica, Arial, sans-serif'

const CWS_URL = 'https://github.com/TanmaySangam18/crossagent-extension/releases/tag/v2.4.0'

const AGENTS = [
  { name: 'Claude',     color: '#da7756', mention: '@claude' },
  { name: 'ChatGPT',   color: '#10a37f', mention: '@chatgpt' },
  { name: 'Gemini',    color: '#4285f4', mention: '@gemini' },
  { name: 'Perplexity',color: '#20808d', mention: '@perplexity' },
  { name: 'Grok',      color: '#1d9bf0', mention: '@grok' },
  { name: 'Mistral',   color: '#ff7000', mention: '@mistral' },
  { name: 'Copilot',   color: '#0078d4', mention: '@copilot' },
]

function Reveal({ children, delay = 0, y = 20, style }: {
  children: React.ReactNode; delay?: number; y?: number; style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  return (
    <motion.div
      ref={ref}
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
          {[{ label: 'Pricing', href: '/pricing' }, { label: 'Dashboard', href: '/dashboard' }].map(l => (
            <Link key={l.label} href={l.href} style={{ color: SUBTLE, textDecoration: 'none', fontSize: 14, fontFamily: SANS }}>{l.label}</Link>
          ))}
          <a href={CWS_URL} target="_blank" rel="noreferrer" style={{ background: TEXT, color: BG, padding: '8px 16px', borderRadius: 7, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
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
    { agent: 'Gemini',  color: '#4285f4', text: 'I\'d add: check your token budget first. Gemini 1.5 Pro handles long context better here.' },
    { agent: 'ChatGPT', color: '#10a37f', text: 'Agreed. Also consider function calling — it\'s more predictable than free-form output for this use case.' },
  ]
  const [visible, setVisible] = useState(0)
  useEffect(() => {
    if (visible >= messages.length) return
    const t = setTimeout(() => setVisible(v => v + 1), visible === 0 ? 800 : 1400)
    return () => clearTimeout(t)
  }, [visible])

  return (
    <div style={{
      width: 340, borderRadius: 14, background: '#18181b', color: '#f4f4f5',
      fontFamily: SANS, fontSize: 13, boxShadow: '0 24px 64px rgba(0,0,0,0.18)',
      overflow: 'hidden', border: '1px solid #2a2a2e',
    }}>
      {/* header */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #2a2a2e', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: 'linear-gradient(135deg,#da7756,#4285f4)' }} />
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>
          CROSSAGENT.SI
        </span>
      </div>
      {/* user message */}
      <div style={{ padding: '14px 14px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ background: 'rgba(255,255,255,0.09)', borderRadius: '12px 12px 3px 12px', padding: '8px 12px', maxWidth: '80%', fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>
            <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.08em' }}>→ @claude @gemini @chatgpt</div>
            what&apos;s the best approach for streaming LLM responses?
          </div>
        </div>
      </div>
      {/* agent replies */}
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
      {/* input */}
      <div style={{ borderTop: '1px solid #2a2a2e', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ flex: 1, background: '#222226', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
          Ask @claude, @gemini, @groq…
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
            <h1 style={{ fontSize: 58, lineHeight: 1.04, letterSpacing: '-0.028em', fontWeight: 600, color: TEXT, margin: 0 }}>
              One tab.<br />All your AIs.<br />One memory.
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p style={{ fontSize: 19, color: MUTED, marginTop: 24, lineHeight: 1.6, maxWidth: 540 }}>
              Type <span style={{ fontFamily: MONO, color: TEXT, fontSize: 16 }}>@claude</span>, <span style={{ fontFamily: MONO, color: TEXT, fontSize: 16 }}>@gemini</span>, or <span style={{ fontFamily: MONO, color: TEXT, fontSize: 16 }}>@all</span> inside any AI chat.
              Every AI responds in a sidebar — right where you are.
              No tab switching. No repeating yourself.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 32 }}>
              <a href={CWS_URL} target="_blank" rel="noreferrer" style={{ background: TEXT, color: BG, padding: '13px 22px', borderRadius: 8, fontSize: 15, fontWeight: 500, textDecoration: 'none' }}>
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

        {/* Tab chaos visual */}
        <Reveal delay={0.14}>
          <div style={{ marginTop: 48, display: 'flex', gap: 0, alignItems: 'flex-end', overflowX: 'auto', paddingBottom: 4 }}>
            {tabs.map((tab, i) => (
              <div key={tab.name} style={{
                minWidth: 160, border: `1px solid ${BORDER}`, borderBottom: 'none',
                borderRadius: '8px 8px 0 0', padding: '10px 16px',
                background: i === 2 ? BG : '#f7f7f7',
                marginRight: -1, position: 'relative',
                zIndex: i === 2 ? 2 : 1,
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
              <div style={{ color: '#4285f4', marginBottom: 24 }}>Gemini: Sure! RSCs allow you to...</div>
              <div style={{ padding: '12px 16px', background: BG, borderRadius: 8, border: `1px solid ${BORDER}`, fontSize: 13, color: MUTED }}>
                ↗ To share this with Claude, you&apos;d have to copy it, open Claude&apos;s tab, paste it in, and start over.
                Then do the same for ChatGPT. Then Perplexity. And none of them will remember tomorrow.
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 40 }}>
            {[
              { icon: '⟷', title: 'They don\'t talk', body: 'Each AI lives in its own bubble. What Claude knows, ChatGPT doesn\'t.' },
              { icon: '⊘', title: 'They don\'t remember', body: 'Close the tab, start over. Every session is day one.' },
              { icon: '⇄', title: 'You do all the work', body: 'Copy, paste, switch tabs, repeat. You\'re the router.' },
            ].map((item, i) => (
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
    { step: '02', title: 'Claude gets the message natively', body: 'The extension finds your Claude tab, types the message in using Claude\'s own input system, and waits for the real response.' },
    { step: '03', title: 'The answer appears in your sidebar', body: 'Claude\'s actual response shows up instantly in the Crossagent panel. labelled "native claude" — the real thing, not a simulation.' },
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

// ─── Memory ───────────────────────────────────────────────────────────────────
function Memory() {
  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}` }}>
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
              and stored in your personal memory layer — Engram.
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
            <p style={{ fontSize: 17, color: MUTED, marginTop: 16, lineHeight: 1.7 }}>
              Your memory. Portable across every AI. Fully deletable anytime.
            </p>
          </Reveal>
        </div>

        {/* Memory card visual */}
        <Reveal delay={0.1}>
          <div style={{ border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: TEXT }}>Your memory</span>
              <span style={{ fontSize: 11, padding: '3px 8px', background: TEXT, color: BG, borderRadius: 4, fontFamily: MONO }}>ENGRAM</span>
            </div>
            {[
              { type: 'fact', content: 'User is a software engineer based in Boston.', via: 'ChatGPT → Claude' },
              { type: 'preference', content: 'User prefers TypeScript over JavaScript.', via: 'Claude → Gemini' },
              { type: 'preference', content: 'User works best with dark mode enabled.', via: 'ChatGPT → Groq' },
              { type: 'episode', content: 'User is building a Chrome extension for cross-AI routing.', via: 'Gemini → Claude' },
              { type: 'fact', content: 'User\'s project backend runs on Railway with pgvector.', via: 'Claude → ChatGPT' },
            ].map((m, i) => (
              <div key={i} style={{ padding: '14px 20px', borderBottom: i < 4 ? `1px solid ${BORDER}` : 'none', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <span style={{
                  fontSize: 10, padding: '2px 7px', borderRadius: 4, fontWeight: 600, flexShrink: 0, marginTop: 2,
                  background: m.type === 'fact' ? '#e8f0fe' : m.type === 'preference' ? '#fce8e6' : '#e6f4ea',
                  color: m.type === 'fact' ? '#1a56db' : m.type === 'preference' ? '#c5221f' : '#137333',
                }}>
                  {m.type}
                </span>
                <div>
                  <div style={{ fontSize: 13, color: TEXT, lineHeight: 1.5 }}>{m.content}</div>
                  <div style={{ fontSize: 11, color: MUTED, marginTop: 3 }}>{m.via}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── How simple ───────────────────────────────────────────────────────────────
function HowSimple() {
  return (
    <section style={{ padding: '80px 32px', borderTop: `1px solid ${BORDER}`, background: '#fafafa' }}>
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
              { n: '3', label: 'Type @mention', body: 'Tag any AI from inside any other AI. That\'s it.' },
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
    <section style={{ padding: '100px 32px', textAlign: 'center' }}>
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
            <a href={CWS_URL} target="_blank" rel="noreferrer" style={{ background: TEXT, color: BG, padding: '15px 28px', borderRadius: 9, fontSize: 16, fontWeight: 500, textDecoration: 'none' }}>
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
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 40 }}>
        <div>
          <div style={{ fontFamily: MONO, fontSize: 15, fontWeight: 500, color: TEXT, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: ACCENT }}>◈</span>
            crossagent.si
          </div>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 10, maxWidth: 240, lineHeight: 1.6 }}>
            One tab. All your AIs. One memory.
          </div>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 10 }}>Boston</div>
        </div>
        {[
          { title: 'Product', links: [{ label: 'Extension', href: CWS_URL }, { label: 'Dashboard', href: '/dashboard' }, { label: 'Pricing', href: '/pricing' }] },
          { title: 'Company', links: [{ label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/privacy' }, { label: 'GitHub ↗', href: 'https://github.com/TanmaySangam18' }] },
        ].map(col => (
          <div key={col.title}>
            <div style={{ fontSize: 12, fontWeight: 600, color: TEXT, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{col.title}</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0' }}>
              {col.links.map(l => (
                <li key={l.label} style={{ marginBottom: 8 }}>
                  <Link href={l.href} style={{ color: SUBTLE, textDecoration: 'none', fontSize: 13 }}>{l.label}</Link>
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
      <Problem />
      <Fix />
      <Memory />
      <HowSimple />
      <CTA />
      <Footer />
    </main>
  )
}
