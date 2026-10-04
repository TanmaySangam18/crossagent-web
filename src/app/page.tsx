'use client'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { SignedIn, SignedOut, SignInButton } from '@clerk/nextjs'
import Link from 'next/link'

// ─── Design tokens ────────────────────────────────────────────────────────────
const BG = '#ffffff'
const TEXT = '#0a0a0a'
const MUTED = '#666666'
const SUBTLE = '#444444'
const BORDER = '#e5e5e5'
const CARD_BG = '#f9f9f9'
const ACCENT = '#2563eb'
const MONO = '"SF Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, monospace'
const SANS = '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif'

// ─── Data ─────────────────────────────────────────────────────────────────────
const AGENTS = [
  { name: '@claude',     color: '#da7756' },
  { name: '@chatgpt',    color: '#10a37f' },
  { name: '@gemini',     color: '#4285f4' },
  { name: '@perplexity', color: '#20808d' },
  { name: '@grok',       color: '#1d9bf0' },
  { name: '@mistral',    color: '#ff7000' },
  { name: '@copilot',    color: '#0078d4' },
]

const CWS_URL = 'https://chromewebstore.google.com/detail/crossagentsi/placeholder'
const GITHUB_URL = 'https://github.com/TanmaySangam18'

// ─── Reveal component (scroll-triggered fade-in) ──────────────────────────────
function Reveal({
  children,
  delay = 0,
  y = 16,
  as: As = 'div',
  style,
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  as?: React.ElementType
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const MotionAs = motion(As as never) as React.ComponentType<React.ComponentProps<typeof motion.div>>
  return (
    <MotionAs
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </MotionAs>
  )
}

// ─── Counter (count-up) ───────────────────────────────────────────────────────
function Counter({ to, suffix = '', duration = 1200 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(to * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration])
  return <span ref={ref}>{val}{suffix}</span>
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Product', href: '#product' },
    { label: 'Blog', href: '#blog' },
    { label: 'Changelog', href: '#changelog' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Docs', href: '#docs' },
    { label: 'Console', href: '/dashboard' },
  ]
  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: BG,
        borderBottom: `1px solid ${BORDER}`,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '14px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            textDecoration: 'none',
            color: TEXT,
            fontFamily: MONO,
            fontSize: 15,
            fontWeight: 500,
          }}
        >
          <span style={{ color: ACCENT, fontSize: 16 }}>◈</span>
          crossagent.si
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              style={{
                color: SUBTLE,
                textDecoration: 'none',
                fontSize: 14,
                fontFamily: SANS,
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText('@all [your question here]')
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <section style={{ padding: '96px 32px 72px', maxWidth: 1100, margin: '0 auto' }}>
      <Reveal>
        <h1
          style={{
            fontSize: 56,
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
            fontWeight: 600,
            color: TEXT,
            margin: 0,
            maxWidth: 900,
          }}
        >
          Cross-agent routing for every AI conversation.
        </h1>
      </Reveal>
      <Reveal delay={0.08}>
        <p style={{ fontSize: 20, color: MUTED, marginTop: 20, maxWidth: 720, lineHeight: 1.5 }}>
          Available as a Chrome extension. Routes natively through your own accounts.
        </p>
      </Reveal>
      <Reveal delay={0.16}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 32 }}>
          <a
            href={CWS_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              background: TEXT,
              color: BG,
              padding: '12px 20px',
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 500,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            Add to Chrome →
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              color: TEXT,
              textDecoration: 'none',
              fontSize: 15,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            Talk to the builder ↗
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.24}>
        <div
          style={{
            marginTop: 48,
            border: `1px solid ${BORDER}`,
            borderRadius: 10,
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            background: '#fcfcfc',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {AGENTS.map((a) => (
              <span
                key={a.name}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 10px',
                  border: `1px solid ${BORDER}`,
                  borderRadius: 999,
                  fontSize: 13,
                  fontFamily: MONO,
                  color: SUBTLE,
                  background: BG,
                }}
              >
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: a.color, display: 'inline-block' }} />
                {a.name}
              </span>
            ))}
          </div>
          <button
            onClick={copy}
            style={{
              background: copied ? '#111' : TEXT,
              color: BG,
              border: 'none',
              padding: '9px 14px',
              borderRadius: 8,
              fontSize: 13,
              fontFamily: SANS,
              cursor: 'pointer',
              fontWeight: 500,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              transition: 'background 0.2s',
            }}
          >
            {copied ? '✓ Copied' : 'Copy @all prompt'}
          </button>
        </div>
      </Reveal>
    </section>
  )
}

// ─── Mission ──────────────────────────────────────────────────────────────────
function Mission() {
  return (
    <section style={{ padding: '72px 32px', maxWidth: 820, margin: '0 auto' }}>
      <Reveal>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: SUBTLE, margin: 0 }}>
          We build the hard routing infrastructure that lets any AI talk to any other AI —
          natively, through your own browser sessions, with no API key and no monthly bill for
          what should be free.
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: SUBTLE, marginTop: 20 }}>
          Our router, the Crossagent Extension, intercepts your @mentions before the host AI
          sees them. It finds or opens the target AI&apos;s tab in the background, injects your
          message using the site&apos;s own input methods — ProseMirror for Claude, Lexical for
          ChatGPT — waits for streaming to stabilize, and returns the full response to your
          panel.
        </p>
      </Reveal>
      <Reveal delay={0.16}>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: SUBTLE, marginTop: 20 }}>
          This is then extended by our memory layer: every API-routed conversation is stored
          and indexed, so any AI can recall what others said — cross-session, cross-tab, fully
          yours.
        </p>
      </Reveal>
      <Reveal delay={0.24}>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: SUBTLE, marginTop: 20 }}>
          We believe the routing layer between AIs should be as invisible and reliable as DNS.
          Crossagent.si is that layer.
        </p>
      </Reveal>

      <Reveal delay={0.3}>
        <div
          style={{
            marginTop: 48,
            border: `1px solid ${BORDER}`,
            borderRadius: 8,
            padding: '32px 40px',
            backgroundColor: BG,
            backgroundImage: 'radial-gradient(#ddd 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          <ArchitectureFigure />
        </div>
        <p
          style={{
            fontSize: 13,
            fontStyle: 'italic',
            color: MUTED,
            marginTop: 14,
            lineHeight: 1.5,
          }}
        >
          Figure 1. Raw @mention enters Crossagent. The extension routes it natively to the
          target AI&apos;s real tab, injects your message using their own input system, waits
          for streaming to finish, and returns the response to your panel. No data passes
          through our servers on native routes.
        </p>
      </Reveal>
    </section>
  )
}

function ArchitectureFigure() {
  return (
    <>
      <style>{`
        @keyframes dashFlow {
          to { stroke-dashoffset: -18; }
        }
        .dashed-flow { animation: dashFlow 1.6s linear infinite; }
      `}</style>
      <svg
        viewBox="0 0 900 380"
        width="100%"
        style={{ display: 'block', fontFamily: MONO, fontSize: 11, letterSpacing: '0.05em' }}
      >
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={ACCENT} />
          </marker>
        </defs>

        {/* LEFT COLUMN */}
        {[
          { y: 40, label: '@MENTION', icon: '✉' },
          { y: 140, label: '@ALL', icon: '↗' },
          { y: 240, label: 'PANEL', icon: '⊞' },
        ].map((b) => (
          <g key={b.label}>
            <rect x={30} y={b.y} width={100} height={80} fill="#fff" stroke={BORDER} strokeWidth={1} rx={4} />
            <text x={80} y={b.y + 36} textAnchor="middle" fontSize={22} fill={TEXT}>{b.icon}</text>
            <text x={80} y={b.y + 64} textAnchor="middle" fill={TEXT} fontWeight={600}>{b.label}</text>
          </g>
        ))}

        {/* CONNECT LEFT -> CENTER */}
        {[80, 180, 280].map((y) => (
          <line
            key={y}
            x1={130} y1={y}
            x2={280} y2={190}
            stroke={ACCENT} strokeWidth={1.3}
            strokeDasharray="6 3"
            className="dashed-flow"
            markerEnd="url(#arrow)"
          />
        ))}

        {/* CENTER BOX */}
        <g>
          <rect x={280} y={60} width={320} height={260} fill="none" stroke={ACCENT} strokeWidth={1.2} strokeDasharray="6 3" rx={6} />
          <text x={440} y={82} textAnchor="middle" fill={TEXT} fontWeight={700}>CROSSAGENT</text>

          {/* Extension core (blue) */}
          <rect x={300} y={110} width={130} height={180} fill={ACCENT} rx={4} />
          <text x={365} y={185} textAnchor="middle" fill="#fff" fontWeight={700} fontSize={13}>EXTENSION</text>
          <text x={365} y={205} textAnchor="middle" fill="#fff" fontSize={11} opacity={0.85}>CORE</text>

          {/* Memory db (gray) */}
          <rect x={450} y={110} width={130} height={180} fill="#f5f5f5" stroke={BORDER} rx={4} />
          <g transform="translate(515,160)">
            <ellipse cx={0} cy={0} rx={18} ry={6} fill="none" stroke={TEXT} strokeWidth={1.2} />
            <path d="M -18 0 L -18 18 A 18 6 0 0 0 18 18 L 18 0" fill="none" stroke={TEXT} strokeWidth={1.2} />
            <ellipse cx={0} cy={18} rx={18} ry={6} fill="none" stroke={TEXT} strokeWidth={1.2} />
          </g>
          <text x={515} y={215} textAnchor="middle" fill={TEXT} fontWeight={700} fontSize={13}>MEMORY DB</text>
          <text x={515} y={234} textAnchor="middle" fill={MUTED} fontSize={11}>V2.3</text>

          {/* Connect ext <-> mem */}
          <line x1={430} y1={200} x2={450} y2={200} stroke={ACCENT} strokeWidth={1.3} strokeDasharray="6 3" className="dashed-flow" />
        </g>

        {/* CONNECT CENTER -> RIGHT */}
        <line
          x1={600} y1={190}
          x2={740} y2={160}
          stroke={ACCENT} strokeWidth={1.3}
          strokeDasharray="6 3" className="dashed-flow"
          markerEnd="url(#arrow)"
        />

        {/* RIGHT COLUMN */}
        <text x={810} y={60} textAnchor="middle" fill={TEXT} fontWeight={700}>INJECT VIA NATIVE TAB</text>
        <rect x={740} y={80} width={140} height={120} fill="#fff" stroke={BORDER} rx={4} />
        <g transform="translate(810,120)">
          <circle cx={0} cy={-8} r={10} fill="none" stroke={TEXT} strokeWidth={1.3} />
          <path d="M -18 22 Q 0 2 18 22" fill="none" stroke={TEXT} strokeWidth={1.3} />
        </g>
        <text x={810} y={170} textAnchor="middle" fill={TEXT} fontWeight={700} fontSize={13}>YOUR AI&apos;S</text>
        <text x={810} y={188} textAnchor="middle" fill={MUTED} fontSize={11}>REAL TAB</text>

        {/* mini agent row */}
        {[
          { x: 745, c: '#da7756', l: 'CL' },
          { x: 805, c: '#10a37f', l: 'GPT' },
          { x: 865, c: '#4285f4', l: 'GEM' },
        ].map((a) => (
          <g key={a.l}>
            <rect x={a.x - 20} y={230} width={40} height={40} fill="#fff" stroke={BORDER} rx={4} />
            <circle cx={a.x} cy={246} r={5} fill={a.c} />
            <text x={a.x} y={263} textAnchor="middle" fill={TEXT} fontSize={9}>{a.l}</text>
          </g>
        ))}
      </svg>
    </>
  )
}

// ─── What we do ───────────────────────────────────────────────────────────────
function WhatWeDo() {
  const cols = [
    {
      title: 'Native routing',
      body: 'Route any @mention directly to the target AI’s real browser tab — using your own logged-in account. No API key. No token limits. ChatGPT free tier, Claude university plan, Gemini free — all work.',
    },
    {
      title: '@all broadcast',
      body: 'Type @all and your message goes to all 7 agents simultaneously. The extension fans out, collects every response, then routes to Claude for synthesis. One question, seven perspectives, one answer.',
    },
    {
      title: 'Cross-agent memory',
      body: 'Every API-routed conversation is stored and semantically indexed. Any AI can recall what others said — cross-session, cross-tab, fully yours. Ask Claude what Gemini said last Tuesday.',
    },
  ]
  return (
    <section id="product" style={{ padding: '72px 32px', maxWidth: 1100, margin: '0 auto' }}>
      <Reveal>
        <h2 style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', margin: 0, color: TEXT }}>
          What we do.
        </h2>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, marginTop: 44 }}>
        {cols.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: TEXT, margin: 0 }}>{c.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.65, color: MUTED, marginTop: 12 }}>{c.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ─── Metrics ──────────────────────────────────────────────────────────────────
function Metrics() {
  const items: { value: React.ReactNode; label: string }[] = [
    { value: <Counter to={7} />, label: 'AI platforms' },
    { value: <Counter to={0} />, label: 'tab switches' },
    { value: '~2–40s', label: 'native wait' },
    { value: <><Counter to={200} />+</>, label: 'free API/mo' },
  ]
  return (
    <section style={{ padding: '72px 32px', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        {items.map((it, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <div>
              <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: '-0.02em', color: TEXT }}>
                {it.value}
              </div>
              <div style={{ fontSize: 14, color: MUTED, marginTop: 6 }}>{it.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.3}>
        <blockquote
          style={{
            borderLeft: `3px solid ${BORDER}`,
            padding: '0 0 0 24px',
            margin: '56px 0 0',
            fontStyle: 'italic',
            color: '#444',
            fontSize: 18,
            lineHeight: 1.6,
            maxWidth: 760,
          }}
        >
          &ldquo;I had Claude in one tab, ChatGPT in another, Gemini in a third. Crossagent
          collapsed them into one panel. I haven&apos;t switched tabs in weeks.&rdquo;
          <footer style={{ marginTop: 12, fontStyle: 'normal', color: MUTED, fontSize: 14 }}>
            — Early beta user
          </footer>
        </blockquote>
      </Reveal>
    </section>
  )
}

// ─── Deployment ───────────────────────────────────────────────────────────────
function Deployment() {
  const cards = [
    {
      title: 'Extension only',
      body: 'Install the Chrome extension. Log in to each AI site. All routing goes through your own browser. Zero backend, zero cost, unlimited.',
    },
    {
      title: 'Extension + dashboard',
      body: 'Connect to the web dashboard. Memory persists across sessions. API fallback routes through Railway when native isn’t available. 200 free API calls/month.',
    },
    {
      title: '@all mode',
      body: 'Ask all 7 agents simultaneously. Responses fan out natively, Claude synthesizes. Built-in for every user — no config required.',
    },
  ]
  return (
    <section style={{ padding: '72px 32px', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <div
              style={{
                border: `1px solid ${BORDER}`,
                borderRadius: 8,
                padding: 32,
                height: '100%',
                background: BG,
              }}
            >
              <h3 style={{ fontSize: 18, fontWeight: 600, margin: 0, color: TEXT }}>{c.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.65, color: MUTED, marginTop: 12 }}>{c.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ─── Trust / Compliance ───────────────────────────────────────────────────────
function Trust() {
  const badges = [
    { label: 'No server on native routes', sub: 'your message never touches our servers' },
    { label: 'Your own accounts', sub: 'we never store your AI credentials' },
    { label: 'Local history', sub: 'chat history in chrome.storage.local, not our DB' },
    { label: 'Delete anytime', sub: 'every memory deletable from the panel' },
  ]
  return (
    <section style={{ padding: '72px 32px', maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
      <Reveal>
        <h2 style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', margin: 0, color: TEXT }}>
          Private by default.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <div
          style={{
            display: 'flex',
            gap: 14,
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginTop: 36,
          }}
        >
          {badges.map((b) => (
            <div
              key={b.label}
              style={{
                border: `1px solid ${BORDER}`,
                borderRadius: 999,
                padding: '10px 18px',
                fontSize: 13,
                color: SUBTLE,
                background: BG,
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                textAlign: 'left',
              }}
            >
              <span style={{ fontWeight: 500, color: TEXT }}>✓ {b.label}</span>
              <span style={{ color: MUTED, fontSize: 12, marginTop: 2 }}>{b.sub}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

// ─── Blog highlights ──────────────────────────────────────────────────────────
function Blog() {
  const posts = [
    {
      title: 'How I built native routing without a single API key',
      tag: 'Engineering',
      date: 'Oct 2026',
      body: 'The execCommand trick, MutationObserver for streaming, and why textContent injection fails on Lexical.',
    },
    {
      title: '@all: broadcasting to 7 AIs and synthesizing in one shot',
      tag: 'Product',
      date: 'Oct 2026',
      body: 'The fan-out architecture, why synthesis goes to native Claude, and chainDepth=1 for loop prevention.',
    },
    {
      title: 'Why the routing layer between AIs should be free',
      tag: 'Essay',
      date: 'Oct 2026',
      body: 'API pricing is a moat, not a feature. Native routing breaks the moat. Here’s what that looks like at scale.',
    },
  ]
  return (
    <section id="blog" style={{ padding: '72px 32px', maxWidth: 1100, margin: '0 auto' }}>
      <Reveal>
        <h2 style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', margin: 0, color: TEXT }}>
          From the builder.
        </h2>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 36 }}>
        {posts.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <article
              style={{
                border: `1px solid ${BORDER}`,
                borderRadius: 8,
                padding: 24,
                background: BG,
                height: '100%',
                transition: 'box-shadow 0.2s, transform 0.2s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.06)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    fontSize: 11,
                    padding: '3px 8px',
                    borderRadius: 999,
                    background: '#f1f1f1',
                    color: SUBTLE,
                    fontWeight: 500,
                  }}
                >
                  {p.tag}
                </span>
                <span style={{ fontSize: 12, color: MUTED }}>{p.date}</span>
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 600, margin: '14px 0 10px', color: TEXT, lineHeight: 1.3 }}>
                {p.title}
              </h3>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.6, margin: 0 }}>{p.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <section style={{ padding: '96px 32px', maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
      <Reveal>
        <h2 style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', margin: 0, color: TEXT }}>
          Get started.
        </h2>
      </Reveal>
      <Reveal delay={0.08}>
        <p style={{ fontSize: 17, color: MUTED, marginTop: 16 }}>
          Install the extension. Type @claude. Done.
        </p>
      </Reveal>
      <Reveal delay={0.16}>
        <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center' }}>
          <a
            href={CWS_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              background: TEXT,
              color: BG,
              padding: '14px 22px',
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 500,
              textDecoration: 'none',
            }}
          >
            Add to Chrome — it&apos;s free →
          </a>
        </div>
      </Reveal>
      <Reveal delay={0.24}>
        <div style={{ marginTop: 20, fontSize: 13, color: MUTED }}>
          <SignedIn>
            <Link href="/dashboard" style={{ color: MUTED, textDecoration: 'underline' }}>
              Open your dashboard →
            </Link>
          </SignedIn>
          <SignedOut>
            <SignInButton>
              <button
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: MUTED,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontFamily: SANS,
                }}
              >
                Sign in to the dashboard →
              </button>
            </SignInButton>
          </SignedOut>
        </div>
      </Reveal>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    {
      title: 'Product',
      links: [
        { label: 'Extension', href: CWS_URL },
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Changelog', href: '#changelog' },
        { label: 'Docs', href: '#docs' },
        { label: 'Console', href: '/dashboard' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'GitHub ↗', href: GITHUB_URL },
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/privacy' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'Twitter/X ↗', href: 'https://twitter.com' },
        { label: 'GitHub ↗', href: GITHUB_URL },
        { label: 'Discord ↗', href: 'https://discord.com' },
      ],
    },
  ]
  return (
    <footer style={{ borderTop: `1px solid ${BORDER}`, padding: '48px 32px 32px', background: BG }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40 }}>
        <div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 15,
              fontWeight: 500,
              color: TEXT,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{ color: ACCENT }}>◈</span>
            crossagent.si
          </div>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 10, maxWidth: 240, lineHeight: 1.5 }}>
            Native routing between AIs. Your accounts, your browser, your memory.
          </div>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 14 }}>San Francisco</div>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <div style={{ fontSize: 12, fontWeight: 600, color: TEXT, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {col.title}
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0' }}>
              {col.links.map((l) => (
                <li key={l.label} style={{ marginBottom: 8 }}>
                  <Link href={l.href} style={{ color: SUBTLE, textDecoration: 'none', fontSize: 13 }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        style={{
          maxWidth: 1100,
          margin: '36px auto 0',
          paddingTop: 20,
          borderTop: `1px solid ${BORDER}`,
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          fontSize: 12,
          color: MUTED,
        }}
      >
        <div>© 2026 crossagent.si</div>
        <div style={{ display: 'flex', gap: 18 }}>
          <Link href="#status" style={{ color: MUTED, textDecoration: 'none' }}>Status</Link>
          <Link href="/privacy" style={{ color: MUTED, textDecoration: 'none' }}>Privacy</Link>
          <Link href="#cookies" style={{ color: MUTED, textDecoration: 'none' }}>Cookie preferences</Link>
        </div>
      </div>
    </footer>
  )
}

// ─── Scroll progress bar ──────────────────────────────────────────────────────
function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: 2,
        background: ACCENT,
        zIndex: 100,
        width,
      }}
    />
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <main style={{ background: BG, color: TEXT, fontFamily: SANS, minHeight: '100vh' }}>
      <ScrollBar />
      <Nav />
      <Hero />
      <Mission />
      <WhatWeDo />
      <Metrics />
      <Deployment />
      <Trust />
      <Blog />
      <FinalCTA />
      <Footer />
    </main>
  )
}
