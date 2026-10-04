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

const REPOS = [
  { name: 'crossagent',     desc: 'Tag any AI from any AI’s chat. Native routing — your accounts, zero API key.' },
  { name: 'competitor-inc', desc: '56-role autonomous AI company. Ships real software. Every irreversible action needs a human.' },
  { name: 'blip',           desc: 'UWB-verified proximity dating. Physics-confirmed meetings, not GPS-spoofable. iOS/SwiftUI.' },
  { name: 'fleetmind',      desc: 'Employee phones as a private AI inference cluster. No new hardware. Zero cloud cost.' },
  { name: 'plink',          desc: 'Post-payment advertising. Customer pays → webhook → lock screen ad in 450ms.' },
  { name: 'agent-rails',    desc: 'Accountability layer for AI agents. What did it do, and who said it could?' },
]

const CWS_URL = 'https://chromewebstore.google.com/detail/crossagentsi/placeholder'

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
  as?: 'div' | 'section' | 'header' | 'footer' | 'article'
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const MotionTag = motion[As] as typeof motion.div
  return (
    <MotionTag
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </MotionTag>
  )
}

// ─── Word-by-word hero headline ───────────────────────────────────────────────
function AnimatedHeadline({ text, style }: { text: string; style?: React.CSSProperties }) {
  const words = text.split(' ')
  return (
    <h1 style={{ ...style, margin: 0 }}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {w}
        </motion.span>
      ))}
    </h1>
  )
}

// ─── Count-up metric ──────────────────────────────────────────────────────────
function Counter({ to, suffix = '', prefix = '', duration = 1.4 }: { to: number; suffix?: string; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * to))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration])
  return <span ref={ref}>{prefix}{n}{suffix}</span>
}

// ─── Pill (agent chip in hero) ────────────────────────────────────────────────
function AgentPill({ a, i }: { a: { name: string; color: string }; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 + i * 0.06, ease: 'easeOut' }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 14px',
        border: `1px solid ${BORDER}`,
        borderRadius: 20,
        background: '#fff',
        fontFamily: MONO,
        fontSize: 12,
        color: TEXT,
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: a.color, display: 'inline-block' }} />
      {a.name}
    </motion.div>
  )
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const { scrollY } = useScroll()
  const shadow = useTransform(scrollY, [0, 40], ['0 0 0 rgba(0,0,0,0)', '0 1px 0 rgba(0,0,0,0.04)'])
  return (
    <motion.header
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'saturate(180%) blur(10px)',
        WebkitBackdropFilter: 'saturate(180%) blur(10px)',
        borderBottom: `1px solid ${BORDER}`,
        boxShadow: shadow as unknown as string,
      }}
    >
      <div style={{
        maxWidth: 1120, margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56,
      }}>
        <Link href="/" style={{
          fontFamily: MONO, fontWeight: 700, fontSize: 14, color: TEXT,
          textDecoration: 'none', letterSpacing: '-0.01em',
        }}>
          crossagent.si
        </Link>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Link href="#product" style={navLink}>Product</Link>
          <Link href="/pricing" style={navLink}>Pricing</Link>
          <Link href="#docs" style={navLink}>
            Docs <span style={{ fontSize: 10, opacity: 0.5 }}>↗</span>
          </Link>
          <a href="https://github.com/TanmaySangam18/crossagent" target="_blank" rel="noopener noreferrer" style={navLink}>
            GitHub <span style={{ fontSize: 10, opacity: 0.5 }}>↗</span>
          </a>
          <SignedIn>
            <Link href="/dashboard" style={navButton}>Console</Link>
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <button style={navButton}>Console</button>
            </SignInButton>
          </SignedOut>
        </nav>
      </div>
    </motion.header>
  )
}

const navLink: React.CSSProperties = {
  fontFamily: SANS, fontSize: 13, color: SUBTLE, textDecoration: 'none',
  fontWeight: 450,
}
const navButton: React.CSSProperties = {
  fontFamily: SANS, fontSize: 13, color: '#fff', background: '#0a0a0a',
  padding: '7px 14px', borderRadius: 6, border: 'none', cursor: 'pointer',
  fontWeight: 500, textDecoration: 'none', display: 'inline-block',
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({
  id,
  children,
  topBorder = true,
  pad = 80,
}: {
  id?: string
  children: React.ReactNode
  topBorder?: boolean
  pad?: number
}) {
  return (
    <section
      id={id}
      style={{
        borderTop: topBorder ? `1px solid ${BORDER}` : undefined,
        padding: `${pad}px 24px`,
      }}
    >
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>{children}</div>
    </section>
  )
}

const h2Style: React.CSSProperties = {
  fontFamily: SANS,
  fontSize: 36,
  fontWeight: 700,
  letterSpacing: '-0.025em',
  lineHeight: 1.15,
  color: TEXT,
  margin: 0,
  maxWidth: 720,
}

const bodyText: React.CSSProperties = {
  fontFamily: SANS,
  fontSize: 16,
  lineHeight: 1.75,
  color: SUBTLE,
  maxWidth: 720,
}

// ─── Diagram ──────────────────────────────────────────────────────────────────
function Diagram() {
  // Boxes positions
  const node = (x: number, y: number, w: number, h: number, label: string, opts: { fill?: string; textFill?: string; stroke?: string; delay?: number } = {}) => (
    <motion.g
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: opts.delay ?? 0 }}
    >
      <rect x={x} y={y} width={w} height={h} rx={4}
        fill={opts.fill ?? '#ffffff'}
        stroke={opts.stroke ?? BORDER}
        strokeWidth={1}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + 4}
        textAnchor="middle"
        fontFamily="monospace"
        fontSize={11}
        fill={opts.textFill ?? MUTED}
        letterSpacing="0.05em"
      >
        {label}
      </text>
    </motion.g>
  )

  return (
    <svg viewBox="0 0 900 420" width="100%" style={{ display: 'block' }}>
      {/* ── Left column: input sources ── */}
      {node(40, 70, 110, 56, '@MENTION', { delay: 0.0 })}
      {node(40, 160, 110, 56, '@ALL',     { delay: 0.1 })}
      {node(40, 250, 110, 56, 'PANEL',    { delay: 0.2 })}

      {/* ── Center: CROSSAGENT box with dashed border ── */}
      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <rect x={290} y={40} width={320} height={300} rx={6}
          fill="transparent" stroke={BORDER} strokeWidth={1}
          strokeDasharray="5 4"
        />
        <text x={450} y={28} textAnchor="middle"
          fontFamily="monospace" fontSize={11}
          fill={TEXT} letterSpacing="0.1em" fontWeight={600}>
          CROSSAGENT
        </text>
      </motion.g>

      {node(320, 140, 130, 90, 'EXTENSION', { fill: ACCENT, textFill: '#fff', stroke: ACCENT, delay: 0.45 })}
      <motion.text
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        x={385} y={200}
        textAnchor="middle" fontFamily="monospace" fontSize={10}
        fill="#fff" letterSpacing="0.08em" opacity={0.9}
      >
        CORE
      </motion.text>

      {node(470, 140, 120, 90, 'MEMORY', { delay: 0.55 })}
      <motion.text
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        x={530} y={200}
        textAnchor="middle" fontFamily="monospace" fontSize={10}
        fill={MUTED} letterSpacing="0.08em"
      >
        V2
      </motion.text>

      {/* ── Right column ── */}
      <motion.text
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        x={790} y={28} textAnchor="middle"
        fontFamily="monospace" fontSize={11} fill={TEXT}
        letterSpacing="0.1em" fontWeight={600}
      >
        NATIVE ROUTING
      </motion.text>
      {node(700, 70, 180, 70, 'YOUR AI TABS', { delay: 0.75 })}

      {/* Small icon boxes for AIs */}
      {node(700, 170, 50, 40, 'CLD', { delay: 0.85 })}
      {node(760, 170, 50, 40, 'GPT', { delay: 0.9 })}
      {node(820, 170, 50, 40, 'GEM', { delay: 0.95 })}
      {node(700, 220, 50, 40, 'PPX', { delay: 1.0 })}
      {node(760, 220, 50, 40, 'GRK', { delay: 1.05 })}
      {node(820, 220, 50, 40, 'MST', { delay: 1.1 })}
      {node(730, 270, 110, 40, 'COPILOT', { delay: 1.15 })}

      {/* ── Connecting dashed lines (animated) ── */}
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4"
          orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L8,4 L0,8 Z" fill={ACCENT} />
        </marker>
      </defs>

      <motion.g
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        {/* Left → center */}
        <path d="M150,98 C210,98 240,185 290,185" fill="none"
          stroke={ACCENT} strokeWidth={1.2} strokeDasharray="6 4"
          className="dashflow" markerEnd="url(#arrow)" />
        <path d="M150,188 L290,188" fill="none"
          stroke={ACCENT} strokeWidth={1.2} strokeDasharray="6 4"
          className="dashflow" markerEnd="url(#arrow)" />
        <path d="M150,278 C210,278 240,195 290,195" fill="none"
          stroke={ACCENT} strokeWidth={1.2} strokeDasharray="6 4"
          className="dashflow" markerEnd="url(#arrow)" />

        {/* Center → right */}
        <path d="M610,170 C650,170 670,105 700,105" fill="none"
          stroke={ACCENT} strokeWidth={1.2} strokeDasharray="6 4"
          className="dashflow" markerEnd="url(#arrow)" />
        <path d="M610,195 L700,195" fill="none"
          stroke={ACCENT} strokeWidth={1.2} strokeDasharray="6 4"
          className="dashflow" markerEnd="url(#arrow)" />
        <path d="M610,220 C650,220 670,285 700,285" fill="none"
          stroke={ACCENT} strokeWidth={1.2} strokeDasharray="6 4"
          className="dashflow" markerEnd="url(#arrow)" />
      </motion.g>
    </svg>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <main style={{
      background: BG, color: TEXT, fontFamily: SANS,
      lineHeight: 1.75, minHeight: '100vh',
    }}>
      <style>{`
        @keyframes dashFlow { to { stroke-dashoffset: -10; } }
        .dashflow { animation: dashFlow 1.4s linear infinite; }
        html { scroll-behavior: smooth; }
        a:hover { color: ${ACCENT}; }
      `}</style>

      <Nav />

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section style={{ padding: '140px 24px 100px', textAlign: 'center' }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{
              fontFamily: MONO, fontSize: 11, color: MUTED,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              marginBottom: 32,
            }}
          >
            Chrome Extension · V2.3.0
          </motion.div>

          <AnimatedHeadline
            text="crossagent.si is building the default routing layer for cross-AI conversations."
            style={{
              fontFamily: SANS,
              fontSize: 'clamp(36px, 5.5vw, 60px)',
              lineHeight: 1.08,
              letterSpacing: '-0.035em',
              fontWeight: 700,
              color: TEXT,
              maxWidth: 880,
              margin: '0 auto',
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              fontFamily: SANS, fontSize: 18, color: MUTED, lineHeight: 1.6,
              marginTop: 28, maxWidth: 560, marginInline: 'auto',
            }}
          >
            Available as a Chrome extension. Works with your existing accounts —
            Claude, ChatGPT, Gemini, and 4 more.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            style={{
              display: 'flex', justifyContent: 'center', gap: 12,
              marginTop: 36, flexWrap: 'wrap',
            }}
          >
            <a href={CWS_URL} target="_blank" rel="noopener noreferrer" style={ctaPrimary}>
              Build with crossagent →
            </a>
            <a href="https://x.com/TanmaySangam18" target="_blank" rel="noopener noreferrer" style={ctaSecondary}>
              Talk to the builder ↗
            </a>
          </motion.div>

          {/* Divider */}
          <div style={{
            height: 1, background: BORDER, maxWidth: 480,
            margin: '56px auto 32px',
          }} />

          {/* Agent pills */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
            gap: 8, marginTop: 8,
          }}>
            {AGENTS.map((a, i) => <AgentPill key={a.name} a={a} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── SECTION 1: MISSION ──────────────────────────────────────────────── */}
      <Section id="mission">
        <Reveal>
          <h2 style={h2Style}>Every AI lives in its own silo. We fix that.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{ marginTop: 28 }}>
            <p style={bodyText}>
              ChatGPT can&rsquo;t see what Claude knows. Gemini can&rsquo;t review what
              Perplexity found. You switch tabs, copy-paste context, start over.
              Every time.
            </p>
            <p style={{ ...bodyText, marginTop: 20 }}>
              Crossagent.si intercepts your @mentions before the host AI sees them,
              routes your message natively to the target AI&rsquo;s real browser tab —
              using your own logged-in account — and returns the response into a
              unified panel. No API key. No token limits. No monthly bill for what
              should be free.
            </p>
            <p style={{ ...bodyText, marginTop: 20 }}>
              We handle the hard infrastructure: keystroke interception before React
              sees it, background tab coordination, streaming stability detection,
              cross-tab history persistence. The routing layer that should have
              existed from day one.
            </p>
          </div>
        </Reveal>
      </Section>

      {/* ── SECTION 2: DIAGRAM ──────────────────────────────────────────────── */}
      <Section id="product">
        <Reveal>
          <h2 style={h2Style}>How crossagent routes messages.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{
            marginTop: 40,
            border: `1px solid ${BORDER}`,
            borderRadius: 8,
            padding: 40,
            backgroundColor: '#fafafa',
            backgroundImage: 'radial-gradient(#d4d4d4 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}>
            <Diagram />
          </div>
          <p style={{
            fontFamily: SANS, fontSize: 13, color: MUTED, fontStyle: 'italic',
            marginTop: 16, maxWidth: 720,
          }}>
            Figure 1. Your message enters Crossagent. The extension routes it
            natively to the target AI&rsquo;s tab, injects it using your logged-in
            account, waits for streaming to finish, and returns the response. No
            data passes through our servers.
          </p>
        </Reveal>
      </Section>

      {/* ── SECTION 3: WHAT WE DO ───────────────────────────────────────────── */}
      <Section id="what">
        <Reveal>
          <h2 style={h2Style}>What we do.</h2>
        </Reveal>
        <div style={{
          marginTop: 40,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 20,
        }}>
          <Reveal delay={0.0}>
            <FeatureCard
              badge="FREE · UNLIMITED"
              badgeColor="green"
              title="Your accounts. Your AIs."
              body="Routes directly to the target AI's real browser tab using your logged-in session. Claude university plan, ChatGPT free tier, Gemini free — all work. Zero API key."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FeatureCard
              badge="200 / MO FREE"
              badgeColor="orange"
              title="When native fails, API catches."
              body="Railway backend handles Groq, Perplexity, Grok, Mistral, Copilot via API. Real Claude and Gemini APIs when native routing is unavailable. 200 free calls/month."
            />
          </Reveal>
          <Reveal delay={0.2}>
            <FeatureCard
              badge="NATIVE"
              badgeColor="green"
              title="Every AI. One question."
              body="Type @all and your message goes to all 7 agents simultaneously. Claude synthesizes the responses into one unified answer automatically."
            />
          </Reveal>
        </div>
      </Section>

      {/* ── SECTION 4: ROUTING STATS ───────────────────────────────────────── */}
      <Section id="stats">
        <Reveal>
          <h2 style={h2Style}>Routing stats.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{
            marginTop: 48,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 0,
            borderTop: `1px solid ${BORDER}`,
            borderBottom: `1px solid ${BORDER}`,
          }}>
            <Metric value={<Counter to={7} />}             label="platforms" />
            <Metric value={<Counter to={0} />}             label="tab switches" border />
            <Metric value={<span>~2&ndash;40s</span>}       label="native wait" border />
            <Metric value={<><Counter to={200} />+</>}      label="free API / mo" border />
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <blockquote style={{
            marginTop: 48, marginInline: 0,
            borderLeft: `3px solid ${BORDER}`,
            paddingLeft: 20,
            fontStyle: 'italic',
            color: SUBTLE,
            fontSize: 18,
            lineHeight: 1.6,
            maxWidth: 720,
          }}>
            &ldquo;I was using Claude in ChatGPT. Crossagent made me realize I never
            have to choose between AIs again.&rdquo;
            <footer style={{
              marginTop: 12, fontStyle: 'normal', fontSize: 13,
              color: MUTED, fontFamily: MONO,
            }}>
              — Early beta user
            </footer>
          </blockquote>
        </Reveal>
      </Section>

      {/* ── SECTION 5: ROUTING MODES ───────────────────────────────────────── */}
      <Section id="modes">
        <Reveal>
          <h2 style={h2Style}>Routing modes.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p style={{ ...bodyText, marginTop: 12 }}>Pick what works for your setup.</p>
        </Reveal>
        <div style={{
          marginTop: 40,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 20,
        }}>
          <Reveal delay={0.0}>
            <ModeCard
              label="Extension only"
              title="Native routing"
              body="Install the extension. Log in to each AI. That's it. All routing goes through your own browser sessions."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ModeCard
              label="Extension + backend"
              title="API hybrid"
              body="Connect your account to the web dashboard. Memory persists. API fallback kicks in when native routing fails."
            />
          </Reveal>
          <Reveal delay={0.2}>
            <ModeCard
              label="@all synthesis"
              title="Multi-agent"
              body="Ask all 7 agents simultaneously. Claude reads every response and synthesizes the best answer. One question, seven perspectives."
            />
          </Reveal>
        </div>
      </Section>

      {/* ── SECTION 6: BUILT IN PUBLIC ─────────────────────────────────────── */}
      <Section id="docs">
        <Reveal>
          <h2 style={h2Style}>Built in public.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p style={{
            fontFamily: SANS, fontSize: 14, color: MUTED,
            marginTop: 10, maxWidth: 720,
          }}>
            Infrastructure tools, not SaaS dashboards.
          </p>
        </Reveal>

        <div style={{ marginTop: 32 }}>
          {REPOS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.05}>
              <a
                href={`https://github.com/TanmaySangam18/${r.name}`}
                target="_blank" rel="noopener noreferrer"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr',
                  gap: 24,
                  alignItems: 'baseline',
                  padding: '18px 0',
                  borderBottom: `1px solid ${BORDER}`,
                  textDecoration: 'none',
                  color: TEXT,
                }}
              >
                <div style={{
                  fontFamily: MONO, fontSize: 12, color: MUTED,
                  letterSpacing: '0.05em',
                }}>
                  2026
                </div>
                <div>
                  <div style={{
                    fontFamily: SANS, fontSize: 16, fontWeight: 600,
                    color: TEXT, marginBottom: 4,
                  }}>
                    {r.name} <span style={{ fontSize: 11, color: MUTED, fontWeight: 400 }}>↗</span>
                  </div>
                  <div style={{
                    fontFamily: SANS, fontSize: 14, color: MUTED,
                    lineHeight: 1.5,
                  }}>
                    {r.desc}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ── SECTION 7: CTA ─────────────────────────────────────────────────── */}
      <Section id="cta" pad={100}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
          <Reveal>
            <h2 style={{ ...h2Style, maxWidth: 'none' }}>Start tagging AIs.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{
              ...bodyText, marginTop: 16, marginInline: 'auto',
              textAlign: 'center',
            }}>
              Install the extension. Open any AI chat. Type @claude, @gemini, or @all. Done.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div style={{ marginTop: 32 }}>
              <a href={CWS_URL} target="_blank" rel="noopener noreferrer" style={{
                ...ctaPrimary, padding: '14px 28px', fontSize: 15, fontWeight: 600,
              }}>
                Add to Chrome — it&rsquo;s free
              </a>
            </div>
            <div style={{ marginTop: 20 }}>
              <SignedIn>
                <Link href="/dashboard" style={{
                  fontFamily: SANS, fontSize: 13, color: MUTED,
                  textDecoration: 'underline',
                }}>
                  Open console →
                </Link>
              </SignedIn>
              <SignedOut>
                <SignInButton mode="modal">
                  <button style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: SANS, fontSize: 13, color: MUTED,
                    textDecoration: 'underline',
                  }}>
                    Sign in to the dashboard →
                  </button>
                </SignInButton>
              </SignedOut>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer style={{ borderTop: `1px solid ${BORDER}`, padding: '48px 24px' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 40,
          }}>
            {/* Brand */}
            <div>
              <div style={{
                fontFamily: MONO, fontWeight: 700, fontSize: 14,
                color: TEXT, letterSpacing: '-0.01em',
              }}>
                crossagent.si
              </div>
              <div style={{
                fontFamily: SANS, fontSize: 13, color: MUTED, marginTop: 8,
              }}>
                San Francisco
              </div>
              <div style={{
                fontFamily: SANS, fontSize: 13, color: MUTED, marginTop: 12,
                maxWidth: 220, lineHeight: 1.5,
              }}>
                Your agents. Your accounts. One panel.
              </div>
            </div>

            {/* Product */}
            <FooterCol
              title="Product"
              items={[
                { label: 'Extension', href: CWS_URL, ext: true },
                { label: 'Dashboard', href: '/dashboard' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Changelog', href: '#docs' },
              ]}
            />
            {/* Company */}
            <FooterCol
              title="Company"
              items={[
                { label: 'GitHub', href: 'https://github.com/TanmaySangam18/crossagent', ext: true },
                { label: 'Docs', href: '#docs' },
                { label: 'Privacy', href: '/privacy' },
                { label: 'Terms', href: '/privacy' },
              ]}
            />
            {/* Connect */}
            <FooterCol
              title="Connect"
              items={[
                { label: 'Twitter / X', href: 'https://x.com/TanmaySangam18', ext: true },
                { label: 'GitHub', href: 'https://github.com/TanmaySangam18', ext: true },
              ]}
            />
          </div>

          <div style={{
            marginTop: 40, paddingTop: 24,
            borderTop: `1px solid ${BORDER}`,
            display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap',
            gap: 16,
            fontFamily: SANS, fontSize: 12, color: MUTED,
          }}>
            <div>© 2026 crossagent.si</div>
            <div style={{ display: 'flex', gap: 16 }}>
              <a href="#" style={{ color: MUTED, textDecoration: 'none' }}>Status</a>
              <Link href="/privacy" style={{ color: MUTED, textDecoration: 'none' }}>Privacy</Link>
              <a href="#" style={{ color: MUTED, textDecoration: 'none' }}>Cookie preferences</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

// ─── Small subcomponents ──────────────────────────────────────────────────────
const ctaPrimary: React.CSSProperties = {
  display: 'inline-block',
  fontFamily: SANS,
  fontSize: 14,
  fontWeight: 500,
  color: '#fff',
  background: '#0a0a0a',
  padding: '11px 20px',
  borderRadius: 8,
  textDecoration: 'none',
  border: 'none',
  cursor: 'pointer',
}

const ctaSecondary: React.CSSProperties = {
  display: 'inline-block',
  fontFamily: SANS,
  fontSize: 14,
  fontWeight: 500,
  color: TEXT,
  background: '#fff',
  padding: '11px 20px',
  borderRadius: 8,
  textDecoration: 'none',
  border: `1px solid ${BORDER}`,
  cursor: 'pointer',
}

function FeatureCard({
  badge, badgeColor, title, body,
}: { badge: string; badgeColor: 'green' | 'orange'; title: string; body: string }) {
  const colors = badgeColor === 'green'
    ? { bg: '#dcfce7', fg: '#166534' }
    : { bg: '#ffedd5', fg: '#9a3412' }
  return (
    <div style={{
      border: `1px solid ${BORDER}`, borderRadius: 8, padding: 32,
      background: '#fff', height: '100%',
    }}>
      <span style={{
        display: 'inline-block',
        background: colors.bg, color: colors.fg,
        fontFamily: MONO, fontSize: 11, fontWeight: 600,
        padding: '3px 8px', borderRadius: 4, letterSpacing: '0.05em',
      }}>
        {badge}
      </span>
      <h3 style={{
        fontFamily: SANS, fontSize: 20, fontWeight: 600,
        color: TEXT, letterSpacing: '-0.015em',
        margin: '16px 0 10px',
      }}>
        {title}
      </h3>
      <p style={{
        fontFamily: SANS, fontSize: 14, lineHeight: 1.65,
        color: MUTED, margin: 0,
      }}>
        {body}
      </p>
    </div>
  )
}

function ModeCard({ label, title, body }: { label: string; title: string; body: string }) {
  return (
    <div style={{
      border: `1px solid ${BORDER}`, borderRadius: 8, padding: 32,
      background: CARD_BG, height: '100%',
    }}>
      <div style={{
        fontFamily: MONO, fontSize: 11, color: MUTED,
        letterSpacing: '0.1em', textTransform: 'uppercase',
      }}>
        {label}
      </div>
      <h3 style={{
        fontFamily: SANS, fontSize: 20, fontWeight: 600,
        color: TEXT, letterSpacing: '-0.015em',
        margin: '10px 0 10px',
      }}>
        {title}
      </h3>
      <p style={{
        fontFamily: SANS, fontSize: 14, lineHeight: 1.65,
        color: MUTED, margin: 0,
      }}>
        {body}
      </p>
    </div>
  )
}

function Metric({ value, label, border }: { value: React.ReactNode; label: string; border?: boolean }) {
  return (
    <div style={{
      padding: '32px 24px',
      borderLeft: border ? `1px solid ${BORDER}` : undefined,
      textAlign: 'center',
    }}>
      <div style={{
        fontFamily: SANS, fontSize: 44, fontWeight: 700,
        color: TEXT, letterSpacing: '-0.03em', lineHeight: 1,
      }}>
        {value}
      </div>
      <div style={{
        fontFamily: MONO, fontSize: 11, color: MUTED,
        letterSpacing: '0.1em', textTransform: 'uppercase',
        marginTop: 10,
      }}>
        {label}
      </div>
    </div>
  )
}

function FooterCol({
  title, items,
}: { title: string; items: { label: string; href: string; ext?: boolean }[] }) {
  return (
    <div>
      <div style={{
        fontFamily: SANS, fontSize: 12, fontWeight: 600,
        color: TEXT, textTransform: 'uppercase', letterSpacing: '0.08em',
        marginBottom: 14,
      }}>
        {title}
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map(it => (
          <li key={it.label} style={{ marginBottom: 10 }}>
            {it.ext ? (
              <a
                href={it.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: SANS, fontSize: 13, color: MUTED,
                  textDecoration: 'none',
                }}
              >
                {it.label} <span style={{ fontSize: 10, opacity: 0.6 }}>↗</span>
              </a>
            ) : (
              <Link
                href={it.href}
                style={{
                  fontFamily: SANS, fontSize: 13, color: MUTED,
                  textDecoration: 'none',
                }}
              >
                {it.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
