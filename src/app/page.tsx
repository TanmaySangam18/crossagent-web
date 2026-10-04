'use client'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { SignedIn, SignedOut, SignInButton } from '@clerk/nextjs'
import Link from 'next/link'

// ─── Design tokens ────────────────────────────────────────────────────────────
const BG = '#141414'
const TEXT = '#f0f0ef'
const CLAUDE = '#da7756'
const GEMINI = '#4285f4'
const NATIVE = '#4ade80'
const BORDER = 'rgba(255,255,255,0.07)'
const CARD = 'rgba(255,255,255,0.03)'
const MONO = 'var(--font-mono), ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace'

const AGENTS = [
  { name: '@claude',     color: CLAUDE },
  { name: '@chatgpt',    color: '#10a37f' },
  { name: '@gemini',     color: GEMINI },
  { name: '@perplexity', color: '#20808d' },
  { name: '@grok',       color: '#1d9bf0' },
  { name: '@mistral',    color: '#ff7000' },
  { name: '@copilot',    color: '#0078d4' },
]

const GH_URL = 'https://github.com/TanmaySangam18/crossagent-web'
const CWS_URL = 'https://chromewebstore.google.com/detail/crossagentsi/placeholder'

// ─── Shared helpers ───────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, y = 24 }: { children: React.ReactNode; delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function Eyebrow({ children, color = 'rgba(255,255,255,0.4)' }: { children: React.ReactNode; color?: string }) {
  return (
    <p
      style={{
        fontFamily: MONO,
        fontSize: 11,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color,
        marginBottom: 20,
      }}
    >
      {children}
    </p>
  )
}

// ─── Hero terminal (typing animation) ─────────────────────────────────────────
type TerminalLine =
  | { kind: 'prompt'; text: string; delay: number }
  | { kind: 'reply'; agent: string; color: string; text: string; delay: number }
  | { kind: 'sys'; text: string; delay: number }

const TERMINAL: TerminalLine[] = [
  { kind: 'prompt', text: '@gemini plan a trip to Tokyo', delay: 0.3 },
  { kind: 'reply', agent: 'gemini', color: GEMINI, text: 'ANA JFK→NRT $680 round trip. 6 nights Shinjuku…', delay: 1.0 },
  { kind: 'prompt', text: '@claude what would you change?', delay: 2.0 },
  { kind: 'reply', agent: 'claude', color: CLAUDE, text: 'Swap day 4 for Kyoto. Fushimi Inari before 7am.', delay: 2.7 },
  { kind: 'prompt', text: '@all summarize the plan', delay: 3.6 },
  { kind: 'sys', text: '[ synthesizing 7 agents… ]', delay: 4.2 },
]

function HeroTerminal() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 7000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      key={tick}
      style={{
        width: '100%',
        maxWidth: 540,
        borderRadius: 14,
        border: `1px solid ${BORDER}`,
        background: 'rgba(10,10,10,0.6)',
        boxShadow: '0 40px 120px -40px rgba(218,119,86,0.25), 0 0 0 1px rgba(255,255,255,0.02) inset',
        overflow: 'hidden',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* chrome */}
      <div
        style={{
          height: 36,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '0 14px',
          borderBottom: `1px solid ${BORDER}`,
          background: 'rgba(255,255,255,0.015)',
        }}
      >
        {['#ff5f57', '#febc2e', '#28c840'].map(c => (
          <span key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.9 }} />
        ))}
        <span style={{ fontFamily: MONO, fontSize: 10, color: 'rgba(255,255,255,0.3)', marginLeft: 12, letterSpacing: '0.08em' }}>
          crossagent · panel
        </span>
        <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: MONO, fontSize: 9, color: NATIVE, letterSpacing: '0.1em' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: NATIVE, boxShadow: `0 0 10px ${NATIVE}` }} />
          LIVE
        </span>
      </div>

      {/* body */}
      <div style={{ padding: '20px 20px 22px', fontFamily: MONO, fontSize: 13, lineHeight: 1.7, minHeight: 260 }}>
        {TERMINAL.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: line.delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', gap: 10, marginBottom: 6 }}
          >
            {line.kind === 'prompt' && (
              <>
                <span style={{ color: 'rgba(255,255,255,0.3)' }}>&gt;</span>
                <span style={{ color: TEXT }}>{line.text}</span>
              </>
            )}
            {line.kind === 'reply' && (
              <>
                <span style={{ color: line.color, minWidth: 72 }}>{line.agent}</span>
                <span style={{ color: 'rgba(240,240,239,0.72)' }}>{line.text}</span>
              </>
            )}
            {line.kind === 'sys' && (
              <span style={{ color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>{line.text}</span>
            )}
          </motion.div>
        ))}
        {/* blinking cursor at end */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.6, duration: 0.3 }}
          style={{ display: 'flex', gap: 10, marginTop: 4 }}
        >
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>&gt;</span>
          <span className="ca-cursor" style={{ display: 'inline-block', width: 8, height: 16, background: TEXT, verticalAlign: 'middle' }} />
        </motion.div>
      </div>
    </div>
  )
}

// ─── Agent chip (strip) ───────────────────────────────────────────────────────
function AgentChip({ name, color, i }: { name: string; color: string; i: number }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 18px',
        border: `1px solid ${BORDER}`,
        borderRadius: 999,
        background: CARD,
        fontFamily: MONO,
        fontSize: 12,
        color: 'rgba(240,240,239,0.75)',
        letterSpacing: '0.04em',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: color,
          boxShadow: `0 0 12px ${color}`,
          animation: `caPulse 2.4s ease-in-out ${i * 0.25}s infinite`,
        }}
      />
      {name}
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const dotGrid = {
    backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
    backgroundSize: '28px 28px',
  } as const

  return (
    <main style={{ background: BG, color: TEXT, overflowX: 'hidden', minHeight: '100vh' }}>

      <style>{`
        @keyframes caPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }
        @keyframes caBlink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        .ca-cursor { animation: caBlink 1s step-end infinite; }
        @keyframes caDash { to { stroke-dashoffset: -24; } }
        .ca-flow { stroke-dasharray: 5 4; animation: caDash 1.4s linear infinite; }
        .ca-flow-slow { stroke-dasharray: 5 4; animation: caDash 2.4s linear infinite; }
        @keyframes caNodeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .ca-node { animation: caNodeIn 0.5s ease forwards; opacity: 0; }
        @keyframes caGlowPulse {
          0%, 100% { opacity: 0.35; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.55; transform: translate(-50%, -50%) scale(1.08); }
        }
        .ca-link:hover { color: ${TEXT} !important; }
        .ca-howcard { transition: transform .25s ease, border-color .25s ease, background .25s ease, box-shadow .25s ease; }
        .ca-howcard:hover {
          transform: translateY(-4px);
          border-left-color: ${CLAUDE} !important;
          background: rgba(255,255,255,0.045) !important;
          box-shadow: 0 20px 40px -24px rgba(0,0,0,0.6);
        }
        .ca-ghcard { transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease, background .25s ease; }
        .ca-ghcard:hover {
          transform: translateY(-4px);
          border-color: rgba(255,255,255,0.18) !important;
          box-shadow: 0 24px 60px -28px rgba(218,119,86,0.35), 0 0 0 1px rgba(218,119,86,0.1);
          background: rgba(255,255,255,0.045) !important;
        }
        .ca-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 10px 30px -10px rgba(255,255,255,0.3); }
        .ca-btn-ghost:hover { border-color: rgba(255,255,255,0.3) !important; color: ${TEXT} !important; }
        @media (max-width: 900px) {
          .ca-hero-grid { grid-template-columns: 1fr !important; }
          .ca-how-grid { grid-template-columns: 1fr !important; }
          .ca-footer { flex-direction: column !important; gap: 16px !important; text-align: center !important; }
        }
      `}</style>

      {/* ── NAV ── */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          borderBottom: `1px solid ${BORDER}`,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          background: 'rgba(20,20,20,0.72)',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 28px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontFamily: MONO, fontSize: 13, fontWeight: 700, letterSpacing: '-0.01em', color: TEXT, textDecoration: 'none' }}>
            crossagent.si
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <Link href="/pricing" className="ca-link" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>
              Pricing
            </Link>
            <a href={GH_URL} target="_blank" rel="noopener noreferrer" className="ca-link" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>
              GitHub ↗
            </a>
            <SignedOut>
              <SignInButton mode="modal">
                <button
                  className="ca-btn-ghost"
                  style={{
                    background: 'transparent', color: TEXT,
                    padding: '7px 16px', fontSize: 12, fontWeight: 600, borderRadius: 8,
                    border: `1px solid rgba(255,255,255,0.14)`,
                    cursor: 'pointer', fontFamily: 'inherit',
                    letterSpacing: '-0.01em',
                    transition: 'border-color .2s ease, color .2s ease',
                  }}
                >
                  Sign in
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard" style={{ background: TEXT, color: '#0a0a0a', padding: '7px 16px', fontSize: 12, fontWeight: 700, borderRadius: 8, textDecoration: 'none' }}>
                Dashboard →
              </Link>
            </SignedIn>
          </div>
        </div>
      </motion.nav>

      {/* ── HERO ── */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '120px 28px 80px',
          overflow: 'hidden',
        }}
      >
        {/* dot grid */}
        <div
          style={{
            position: 'absolute', inset: 0, ...dotGrid,
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />
        {/* subtle orange glow */}
        <div
          style={{
            position: 'absolute',
            top: '45%', left: '70%',
            width: 500, height: 500,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${CLAUDE}22 0%, transparent 60%)`,
            filter: 'blur(60px)',
            pointerEvents: 'none',
          }}
        />

        <motion.div
          className="ca-hero-grid"
          style={{
            position: 'relative',
            maxWidth: 1200,
            margin: '0 auto',
            width: '100%',
            display: 'grid',
            gridTemplateColumns: '1.3fr 1fr',
            gap: 60,
            alignItems: 'center',
            y: heroY,
            opacity: heroOpacity,
          }}
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Eyebrow>Chrome Extension · v2.3.0 · 7 Platforms</Eyebrow>
            </motion.div>

            <h1
              style={{
                fontSize: 'clamp(52px, 7.5vw, 104px)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 0.98,
                margin: '0 0 32px',
                color: TEXT,
              }}
            >
              {['Every AI.', 'One thread.', 'Zero friction.'].map((line, i) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.8, delay: 0.25 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  style={{ display: 'block' }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              style={{
                fontSize: 15,
                lineHeight: 1.75,
                color: 'rgba(255,255,255,0.5)',
                maxWidth: 500,
                margin: '0 0 44px',
              }}
            >
              Type <code style={{ fontFamily: MONO, fontSize: 13, background: 'rgba(255,255,255,0.06)', padding: '2px 7px', borderRadius: 5, color: TEXT }}>@claude</code> in ChatGPT.
              Tag <code style={{ fontFamily: MONO, fontSize: 13, background: 'rgba(255,255,255,0.06)', padding: '2px 7px', borderRadius: 5, color: TEXT }}>@gemini</code> in Claude.
              Your agents respond in a floating panel — native routing through your own accounts.
              No API key. No limits.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}
            >
              <a
                href={CWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ca-btn-primary"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  background: TEXT, color: '#0a0a0a',
                  padding: '13px 22px', fontSize: 14, fontWeight: 700,
                  borderRadius: 10, textDecoration: 'none',
                  letterSpacing: '-0.01em',
                  transition: 'transform .2s ease, box-shadow .2s ease',
                }}
              >
                Add to Chrome →
              </a>
              <a
                href={GH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ca-btn-ghost"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'transparent', color: 'rgba(255,255,255,0.6)',
                  padding: '13px 22px', fontSize: 14, fontWeight: 500,
                  borderRadius: 10, textDecoration: 'none',
                  border: `1px solid rgba(255,255,255,0.14)`,
                  letterSpacing: '-0.01em',
                  transition: 'border-color .2s ease, color .2s ease',
                }}
              >
                View on GitHub ↗
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', justifyContent: 'flex-end' }}
          >
            <HeroTerminal />
          </motion.div>
        </motion.div>
      </section>

      {/* ── AGENT STRIP ── */}
      <section
        style={{
          borderTop: `1px solid ${BORDER}`,
          borderBottom: `1px solid ${BORDER}`,
          padding: '28px 28px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            maxWidth: 1200, margin: '0 auto',
            display: 'flex', alignItems: 'center',
            gap: 14, flexWrap: 'wrap', justifyContent: 'center',
          }}
        >
          <span style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginRight: 8 }}>
            Supported ·
          </span>
          {AGENTS.map((a, i) => (
            <AgentChip key={a.name} name={a.name} color={a.color} i={i} />
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: '140px 28px', borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
            <h2
              style={{
                fontSize: 'clamp(36px, 5vw, 60px)',
                fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
                margin: '0 0 72px', maxWidth: 760,
              }}
            >
              Three keystrokes. Any AI.
            </h2>
          </Reveal>

          <div
            className="ca-how-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20,
            }}
          >
            {[
              { n: '01', title: 'Tag', body: 'Type @claude, @gemini, or @all in any AI chat. The extension intercepts before the host AI sees it.' },
              { n: '02', title: 'Route', body: "Native routing sends your message directly to the target AI's real tab, using your logged-in account." },
              { n: '03', title: 'Respond', body: 'The response streams back into the Crossagent panel. Cross-agent context included automatically.' },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <div
                  className="ca-howcard"
                  style={{
                    border: `1px solid ${BORDER}`,
                    borderLeft: '2px solid transparent',
                    borderRadius: 12,
                    background: CARD,
                    padding: '36px 32px',
                    height: '100%',
                    minHeight: 240,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <p style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.3)', margin: '0 0 28px' }}>
                    {s.n}
                  </p>
                  <h3 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 14px', color: TEXT }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.75, margin: 0 }}>
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARCHITECTURE ── */}
      <section style={{ padding: '140px 28px', borderBottom: `1px solid ${BORDER}`, position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute', inset: 0, ...dotGrid,
            opacity: 0.6,
            maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
          <Reveal>
            <Eyebrow>Routing architecture</Eyebrow>
            <h2
              style={{
                fontSize: 'clamp(36px, 5vw, 60px)',
                fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
                margin: '0 0 56px', maxWidth: 760,
              }}
            >
              Native first. API fallback.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              style={{
                border: `1px solid ${BORDER}`,
                borderRadius: 16,
                background: 'rgba(255,255,255,0.015)',
                padding: '28px 20px',
              }}
            >
              <svg viewBox="0 0 900 460" style={{ width: '100%', height: 'auto', display: 'block' }} xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(255,255,255,0.4)" />
                  </marker>
                  <marker id="arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill={NATIVE} />
                  </marker>
                  <marker id="arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill={CLAUDE} />
                  </marker>
                </defs>

                {/* Edges */}
                <line x1="450" y1="48" x2="450" y2="88" className="ca-flow" stroke="rgba(255,255,255,0.4)" strokeWidth="1.4" markerEnd="url(#arr)" />
                <line x1="450" y1="150" x2="450" y2="188" className="ca-flow" stroke="rgba(255,255,255,0.4)" strokeWidth="1.4" markerEnd="url(#arr)" />
                <path d="M 400 240 Q 240 262 210 288" className="ca-flow" stroke={NATIVE} strokeWidth="1.4" fill="none" markerEnd="url(#arr-g)" />
                <path d="M 500 240 Q 660 262 690 288" className="ca-flow" stroke={CLAUDE} strokeWidth="1.4" fill="none" markerEnd="url(#arr-o)" />
                <line x1="210" y1="348" x2="210" y2="388" className="ca-flow-slow" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" markerEnd="url(#arr)" />
                <line x1="690" y1="348" x2="690" y2="388" className="ca-flow-slow" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" markerEnd="url(#arr)" />

                {/* YOUR MESSAGE */}
                <g className="ca-node" style={{ animationDelay: '0s' }}>
                  <rect x="340" y="8" width="220" height="40" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
                  <text x="450" y="33" textAnchor="middle" fill={TEXT} fontSize="11" fontFamily={MONO} letterSpacing="2.5">YOUR MESSAGE</text>
                </g>

                {/* EXTENSION */}
                <g className="ca-node" style={{ animationDelay: '0.15s' }}>
                  <rect x="300" y="88" width="300" height="62" rx="10" fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.22)" />
                  <circle cx="326" cy="119" r="5" fill={CLAUDE} />
                  <text x="450" y="117" textAnchor="middle" fill={TEXT} fontSize="12" fontFamily={MONO} fontWeight="700" letterSpacing="2">CROSSAGENT EXTENSION</text>
                  <text x="450" y="136" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily={MONO} letterSpacing="1">@mention intercept · DOM injection</text>
                </g>

                {/* decision node */}
                <g className="ca-node" style={{ animationDelay: '0.3s' }}>
                  <rect x="370" y="188" width="160" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" />
                  <text x="450" y="211" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10" fontFamily={MONO} letterSpacing="2">ROUTE DECISION</text>
                  <text x="450" y="228" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily={MONO} letterSpacing="1">native vs api fallback</text>
                </g>

                {/* NATIVE ROUTE */}
                <g className="ca-node" style={{ animationDelay: '0.45s' }}>
                  <rect x="60" y="288" width="300" height="60" rx="10" fill="rgba(74,222,128,0.08)" stroke="rgba(74,222,128,0.45)" />
                  <circle cx="86" cy="318" r="5" fill={NATIVE} />
                  <text x="210" y="316" textAnchor="middle" fill={NATIVE} fontSize="12" fontFamily={MONO} fontWeight="700" letterSpacing="2.5">NATIVE ROUTE</text>
                  <text x="210" y="333" textAnchor="middle" fill="rgba(74,222,128,0.55)" fontSize="10" fontFamily={MONO} letterSpacing="1.5">free · unlimited</text>
                </g>

                {/* API ROUTE */}
                <g className="ca-node" style={{ animationDelay: '0.45s' }}>
                  <rect x="540" y="288" width="300" height="60" rx="10" fill="rgba(218,119,86,0.08)" stroke="rgba(218,119,86,0.45)" />
                  <circle cx="566" cy="318" r="5" fill={CLAUDE} />
                  <text x="690" y="316" textAnchor="middle" fill={CLAUDE} fontSize="12" fontFamily={MONO} fontWeight="700" letterSpacing="2.5">API ROUTE</text>
                  <text x="690" y="333" textAnchor="middle" fill="rgba(218,119,86,0.6)" fontSize="10" fontFamily={MONO} letterSpacing="1.5">200/mo free</text>
                </g>

                {/* 7 TABS */}
                <g className="ca-node" style={{ animationDelay: '0.6s' }}>
                  <rect x="60" y="388" width="300" height="52" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
                  <text x="210" y="410" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="10" fontFamily={MONO} fontWeight="700" letterSpacing="2">7 AI TABS</text>
                  <text x="210" y="428" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily={MONO} letterSpacing="1">claude · chatgpt · gemini · grok · …</text>
                </g>

                {/* BACKEND */}
                <g className="ca-node" style={{ animationDelay: '0.6s' }}>
                  <rect x="540" y="388" width="300" height="52" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
                  <text x="690" y="410" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="10" fontFamily={MONO} fontWeight="700" letterSpacing="2">RAILWAY BACKEND</text>
                  <text x="690" y="428" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily={MONO} letterSpacing="1">groq · claude api · gemini api</text>
                </g>

                {/* panel + memory arrows down */}
                <path d="M 210 440 Q 210 455 450 455" className="ca-flow-slow" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" fill="none" />
                <path d="M 690 440 Q 690 455 450 455" className="ca-flow-slow" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" fill="none" />
              </svg>

              {/* PANEL + MEMORY label below SVG for cleaner look */}
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
                <div
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 10,
                    padding: '10px 20px',
                    border: `1px solid ${BORDER}`,
                    borderRadius: 10,
                    background: CARD,
                    fontFamily: MONO, fontSize: 11, letterSpacing: '0.18em',
                    color: 'rgba(255,255,255,0.7)',
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: NATIVE, boxShadow: `0 0 10px ${NATIVE}` }} />
                  PANEL + MEMORY
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── GITHUB SHOWCASE ── */}
      <section style={{ padding: '140px 28px', borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Reveal>
            <Eyebrow>Built in public</Eyebrow>
            <h2
              style={{
                fontSize: 'clamp(36px, 5vw, 60px)',
                fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
                margin: '0 0 14px',
              }}
            >
              More from the builder.
            </h2>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.75, margin: '0 0 56px', maxWidth: 520 }}>
              Infrastructure tools, not SaaS dashboards.
            </p>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 16,
            }}
          >
            {[
              { name: 'crossagent',     desc: "Tag any AI from any AI's chat. Native routing — your accounts, zero API key." },
              { name: 'competitor-inc', desc: '56-role autonomous AI company. Ships real software. Every irreversible action needs a human.' },
              { name: 'blip',           desc: 'UWB-verified proximity dating. Physics-confirmed meetings, not GPS-spoofable. iOS/SwiftUI.' },
              { name: 'fleetmind',      desc: 'Employee phones as a private AI inference cluster. No new hardware. Zero cloud cost.' },
              { name: 'plink',          desc: 'Post-payment advertising. Customer pays → webhook → OpenRTB bid → lock screen ad in 450ms.' },
              { name: 'agent-rails',    desc: 'Accountability layer for AI agents. What did it do, and who said it could? Apache-2.0.' },
            ].map((r, i) => (
              <Reveal key={r.name} delay={i * 0.07}>
                <a
                  href={`https://github.com/TanmaySangam18/${r.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ca-ghcard"
                  style={{
                    display: 'flex', flexDirection: 'column', gap: 16,
                    border: `1px solid ${BORDER}`,
                    borderRadius: 14,
                    padding: '26px 24px',
                    minHeight: 170,
                    background: CARD,
                    textDecoration: 'none', color: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: TEXT, letterSpacing: '-0.01em' }}>
                      {r.name}
                    </span>
                    <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.3)' }}>↗</span>
                  </div>
                  <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, margin: 0, flex: 1 }}>
                    {r.desc}
                  </p>
                  <div
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      fontFamily: MONO, fontSize: 10, color: 'rgba(255,255,255,0.3)',
                      letterSpacing: '0.1em', textTransform: 'lowercase',
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 136.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                    </svg>
                    github.com/TanmaySangam18
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          padding: '160px 28px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          borderBottom: `1px solid ${BORDER}`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%', left: '50%',
            width: 720, height: 720,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${CLAUDE}26 0%, ${GEMINI}18 45%, transparent 70%)`,
            filter: 'blur(60px)',
            pointerEvents: 'none',
            animation: 'caGlowPulse 7s ease-in-out infinite',
          }}
        />
        <Reveal>
          <h2
            style={{
              position: 'relative',
              fontSize: 'clamp(44px, 7vw, 88px)',
              fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.98,
              margin: '0 0 24px', color: TEXT,
            }}
          >
            Your agents.<br />One thread.
          </h2>
          <p
            style={{
              position: 'relative',
              fontSize: 16, color: 'rgba(255,255,255,0.5)', lineHeight: 1.75,
              margin: '0 auto 52px', maxWidth: 420,
            }}
          >
            Install the extension. Tag any AI. Done.
          </p>
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <a
              href={CWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ca-btn-primary"
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                background: TEXT, color: '#0a0a0a',
                padding: '16px 32px', fontSize: 15, fontWeight: 700,
                borderRadius: 12, textDecoration: 'none',
                letterSpacing: '-0.01em',
                width: '100%', maxWidth: 320,
                transition: 'transform .2s ease, box-shadow .2s ease',
              }}
            >
              Add to Chrome — it&apos;s free
            </a>
            <SignedOut>
              <SignInButton mode="modal">
                <button
                  style={{
                    background: 'transparent', border: 'none',
                    color: 'rgba(255,255,255,0.45)',
                    fontSize: 13, cursor: 'pointer',
                    fontFamily: 'inherit', letterSpacing: '-0.01em',
                  }}
                >
                  Or sign in for dashboard →
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard" style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, textDecoration: 'none' }}>
                Or go to dashboard →
              </Link>
            </SignedIn>
          </div>
        </Reveal>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: '32px 28px' }}>
        <div
          className="ca-footer"
          style={{
            maxWidth: 1200, margin: '0 auto',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            fontFamily: MONO, fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.04em',
          }}
        >
          <span>crossagent.si</span>
          <span style={{ color: 'rgba(255,255,255,0.25)' }}>
            @claude · @gemini · @chatgpt · @all
          </span>
          <div style={{ display: 'flex', gap: 22 }}>
            <Link href="/privacy" className="ca-link" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Privacy</Link>
            <Link href="/pricing" className="ca-link" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Pricing</Link>
            <a href={GH_URL} target="_blank" rel="noopener noreferrer" className="ca-link" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>GitHub ↗</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
