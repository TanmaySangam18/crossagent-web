'use client'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { SignedIn, SignedOut, SignInButton } from '@clerk/nextjs'
import Link from 'next/link'

// ─── Agent orbs config ────────────────────────────────────────────────────────
const AGENTS = [
  { name: '@claude',     color: '#da7756', x: '15%',  y: '30%', delay: 0 },
  { name: '@gemini',    color: '#4285f4', x: '78%',  y: '18%', delay: 0.4 },
  { name: '@chatgpt',   color: '#10a37f', x: '88%',  y: '65%', delay: 0.8 },
  { name: '@grok',      color: '#1d9bf0', x: '8%',   y: '72%', delay: 1.2 },
  { name: '@mistral',   color: '#ff7000', x: '50%',  y: '88%', delay: 0.6 },
  { name: '@perplexity',color: '#20808d', x: '65%',  y: '42%', delay: 1.0 },
]

// ─── Thread demo messages ─────────────────────────────────────────────────────
const THREAD = [
  { who: 'you', msg: 'Plan a 7 day trip to Japan under $2000.', delay: 0 },
  { who: 'chatgpt', msg: 'Day 1: Arrive Tokyo. Shinjuku hotel $80/night...', delay: 0.8, color: '#10a37f' },
  { who: 'you', msg: '@claude what would you change about this plan?', delay: 1.6, highlight: true },
  { who: 'claude · crossagent.si', msg: "I'd swap day 4 for Kyoto. Fushimi Inari alone is worth two days.", delay: 2.4, color: '#da7756' },
  { who: 'you', msg: '@gemini find me the cheapest flights from JFK.', delay: 3.2, highlight: true },
  { who: 'gemini · crossagent.si', msg: 'ANA has JFK→NRT for $680 round trip departing Saturday.', delay: 4.0, color: '#4285f4' },
]

// ─── Floating orb component ───────────────────────────────────────────────────
function Orb({ color, x, y, delay }: { color: string; x: string; y: string; delay: number }) {
  return (
    <motion.div
      style={{
        position: 'absolute', left: x, top: y,
        width: 280, height: 280,
        borderRadius: '50%',
        background: color,
        filter: 'blur(80px)',
        opacity: 0.18,
        transform: 'translate(-50%, -50%)',
      }}
      animate={{
        x: [0, 30, -20, 10, 0],
        y: [0, -20, 30, -10, 0],
        scale: [1, 1.12, 0.95, 1.06, 1],
      }}
      transition={{
        duration: 12 + delay * 2,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  )
}

// ─── Animated headline word ───────────────────────────────────────────────────
const wordVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  show:   { opacity: 1, y: 0,  filter: 'blur(0px)' },
}

function AnimatedHeadline({ text }: { text: string }) {
  return (
    <motion.h1
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.08, delayChildren: 0.3 }}
      style={{
        fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 800,
        letterSpacing: '-0.045em', lineHeight: 1.0,
        color: '#fff', marginBottom: 32,
      }}
    >
      {text.split(' ').map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariants}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {word}
        </motion.span>
      ))}
    </motion.h1>
  )
}

// ─── Scroll reveal wrapper ────────────────────────────────────────────────────
function Reveal({ children, delay = 0, y = 32 }: { children: React.ReactNode; delay?: number; y?: number }) {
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

// ─── Animated counter ─────────────────────────────────────────────────────────
function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = () => {
      start += Math.ceil((to - start) * 0.1) || 1
      setVal(Math.min(start, to))
      if (start < to) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, to])
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}

// ─── Thread row (animated) ────────────────────────────────────────────────────
function ThreadRow({ who, msg, delay, color, highlight }: typeof THREAD[0]) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: delay * 0.18 }}
      style={{ display: 'flex', gap: 16, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
    >
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: 12, minWidth: 180,
        color: color || (highlight ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.22)'),
        flexShrink: 0, paddingTop: 1,
      }}>
        {who}
      </span>
      <span style={{ fontSize: 14, color: highlight ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
        {msg}
      </span>
    </motion.div>
  )
}

// ─── Agent chip ───────────────────────────────────────────────────────────────
function AgentChip({ name, color, delay }: { name: string; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 + delay, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{ scale: 1.07, y: -2 }}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 20, padding: '6px 14px', fontSize: 13,
        fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.75)',
        cursor: 'default',
      }}
    >
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: color, display: 'inline-block' }} />
      {name}
    </motion.div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <main style={{ background: '#141414', color: '#fff', overflowX: 'hidden' }}>

      {/* ── Nav ── */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(20px)',
          background: 'rgba(20,20,20,0.8)',
        }}
      >
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 24px', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, letterSpacing: '-0.02em' }}>
            crossagent.si
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <a href="#how" style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', transition: 'color 0.15s' }}>How it works</a>
            <Link href="/pricing" style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)' }}>Pricing</Link>
            <SignedOut>
              <SignInButton mode="modal">
                <button style={{ background: '#fff', color: '#000', padding: '7px 16px', fontSize: 13, fontWeight: 600, borderRadius: 6 }}>
                  Get started
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard" style={{ background: '#fff', color: '#000', padding: '7px 16px', fontSize: 13, fontWeight: 600, borderRadius: 6 }}>
                Dashboard →
              </Link>
            </SignedIn>
          </div>
        </div>
      </motion.nav>

      {/* ── Hero ── */}
      <section ref={heroRef} style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'hidden', padding: '0 24px' }}>
        {/* Orb background */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {AGENTS.map(a => <Orb key={a.name} {...a} />)}
          {/* Grid overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }} />
          {/* Radial fade */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, #141414 100%)',
          }} />
        </div>

        <motion.div
          style={{ maxWidth: 900, margin: '0 auto', width: '100%', paddingTop: 80, y: heroY, opacity: heroOpacity }}
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 28 }}
          >
            Cross-agent protocol
          </motion.p>

          <AnimatedHeadline text="Your AIs should talk to each other." />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontSize: 18, color: 'rgba(255,255,255,0.45)', maxWidth: 520, marginBottom: 48, lineHeight: 1.7 }}
          >
            Type <code style={{ fontFamily: 'var(--font-mono)', fontSize: 15, background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: 5, color: 'rgba(255,255,255,0.85)' }}>@claude</code> inside ChatGPT.
            Claude responds in the same thread. Full context. No tab switching.
          </motion.p>

          {/* Agent chips */}
          <motion.div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 48 }}>
            {AGENTS.map((a, i) => <AgentChip key={a.name} name={a.name} color={a.color} delay={i * 0.06} />)}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.3 }}
            style={{ display: 'flex', alignItems: 'center', gap: 20 }}
          >
            <SignedOut>
              <SignInButton mode="modal">
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  style={{ background: '#fff', color: '#000', padding: '14px 28px', fontSize: 15, fontWeight: 600, borderRadius: 8, border: 'none', cursor: 'pointer' }}
                >
                  Get started free
                </motion.button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <motion.span
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  style={{ background: '#fff', color: '#000', padding: '14px 28px', fontSize: 15, fontWeight: 600, borderRadius: 8, display: 'inline-block', cursor: 'pointer' }}
                >
                  Go to dashboard →
                </motion.span>
              </Link>
            </SignedIn>
            <a href="#demo" style={{ fontSize: 14, color: 'rgba(255,255,255,0.35)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              See it live ↓
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)' }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)', margin: '0 auto' }}
          />
        </motion.div>
      </section>

      {/* ── Stats bar ── */}
      <Reveal>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '32px 24px' }}>
          <div style={{ maxWidth: 1120, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 32 }}>
            {[
              { n: 7,    suffix: '',   label: 'AI platforms' },
              { n: 200,  suffix: '+',  label: 'free API calls/month' },
              { n: 0,    suffix: '',   label: 'tab switches needed' },
              { n: 1,    suffix: '',   label: 'panel to rule them all' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em', color: '#fff' }}>
                  <Counter to={s.n} suffix={s.suffix} />
                </div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 4, fontFamily: 'var(--font-mono)', letterSpacing: '0.06em' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ── Live thread demo ── */}
      <section id="demo" style={{ padding: '120px 24px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <Reveal>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: 16 }}>Live demo</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 48, lineHeight: 1.1 }}>
              One thread.<br />Every AI.
            </h2>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 16, overflow: 'hidden',
              background: 'rgba(255,255,255,0.02)',
            }}
          >
            {/* Window chrome */}
            <div style={{
              background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)',
              padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 8,
            }}>
              {['#ff5f57','#febc2e','#28c840'].map(c => (
                <motion.div key={c} whileHover={{ scale: 1.2 }} style={{ width: 11, height: 11, borderRadius: '50%', background: c }} />
              ))}
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(255,255,255,0.18)', marginLeft: 10 }}>
                chatgpt.com — live crossagent thread
              </span>
            </div>
            <div style={{ padding: '24px 28px' }}>
              {THREAD.map((row, i) => <ThreadRow key={i} {...row} />)}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how" style={{ padding: '120px 24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <Reveal>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: 16 }}>How it works</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 80, lineHeight: 1.1 }}>
              Three keystrokes.<br />Zero friction.
            </h2>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2 }}>
            {[
              { n: '01', title: 'Tag any AI', body: 'Type @claude, @gemini, or @chatgpt inside any AI chat. The extension intercepts it before the host even sees it.' },
              { n: '02', title: 'They respond in thread', body: 'The tagged AI reads the full conversation, responds with context, and its reply appears right in the panel.' },
              { n: '03', title: 'Memory + receipt', body: 'Every interaction is stored. Any AI can recall what others said. Cross-session. Cross-tab. Fully yours.' },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 0.15}>
                <motion.div
                  whileHover={{ background: 'rgba(255,255,255,0.04)' }}
                  transition={{ duration: 0.2 }}
                  style={{
                    border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14,
                    padding: '40px 36px', height: '100%',
                  }}
                >
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(255,255,255,0.25)', marginBottom: 24, letterSpacing: '0.1em' }}>{s.n}</p>
                  <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 14, letterSpacing: '-0.02em' }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7 }}>{s.body}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Architecture diagram ── */}
      <section style={{ padding: '120px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}>
        {/* Dotted grid backdrop */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, #000 40%, transparent 100%)',
        }} />
        <div style={{ maxWidth: 1120, margin: '0 auto', position: 'relative' }}>
          <Reveal>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: 16 }}>Architecture</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 56, lineHeight: 1.1 }}>
              How your @mentions<br />get where they&apos;re going.
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <style>{`
              @keyframes dashFlow { to { stroke-dashoffset: -20; } }
              .ca-flow { stroke-dasharray: 6 4; animation: dashFlow 1.2s linear infinite; }
              .ca-flow-slow { stroke-dasharray: 6 4; animation: dashFlow 2s linear infinite; }
              @keyframes nodeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
              .ca-node { animation: nodeIn 0.6s ease forwards; opacity: 0; }
            `}</style>
            <div style={{
              border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16,
              background: 'rgba(255,255,255,0.015)',
              padding: '32px 20px',
              position: 'relative',
            }}>
              <svg viewBox="0 0 1000 720" style={{ width: '100%', height: 'auto', display: 'block' }} xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(255,255,255,0.4)" />
                  </marker>
                  <marker id="arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#4ade80" />
                  </marker>
                  <marker id="arrow-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#fb923c" />
                  </marker>
                </defs>

                {/* ── Lines (behind nodes) ── */}
                {/* message -> extension */}
                <line x1="500" y1="60" x2="500" y2="110" className="ca-flow" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                {/* extension -> router */}
                <line x1="500" y1="170" x2="500" y2="220" className="ca-flow" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                {/* router -> native */}
                <path d="M 460 280 Q 280 310 240 350" className="ca-flow" stroke="#4ade80" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-green)" />
                {/* router -> api */}
                <path d="M 540 280 Q 720 310 760 350" className="ca-flow" stroke="#fb923c" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-orange)" />
                {/* native -> tabs */}
                <line x1="240" y1="410" x2="240" y2="450" className="ca-flow-slow" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                {/* api -> providers */}
                <line x1="760" y1="410" x2="760" y2="450" className="ca-flow-slow" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                {/* tabs merge to response */}
                <path d="M 240 580 Q 240 620 500 625" className="ca-flow-slow" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
                <path d="M 760 540 Q 760 620 500 625" className="ca-flow-slow" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />

                {/* ── Nodes ── */}
                {/* YOUR MESSAGE */}
                <g className="ca-node" style={{ animationDelay: '0s' }}>
                  <rect x="380" y="20" width="240" height="40" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
                  <text x="500" y="45" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="11" fontFamily="var(--font-mono), monospace" letterSpacing="2">YOUR MESSAGE</text>
                </g>
                {/* EXTENSION */}
                <g className="ca-node" style={{ animationDelay: '0.15s' }}>
                  <rect x="340" y="110" width="320" height="60" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
                  <circle cx="365" cy="140" r="5" fill="#da7756" />
                  <text x="500" y="137" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="11" fontFamily="var(--font-mono), monospace" letterSpacing="2">@MENTION DETECTED</text>
                  <text x="500" y="156" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1">chrome extension · DOM intercept</text>
                </g>
                {/* ROUTER */}
                <g className="ca-node" style={{ animationDelay: '0.3s' }}>
                  <rect x="360" y="220" width="280" height="60" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.3)" />
                  <circle cx="385" cy="250" r="5" fill="#fff" />
                  <text x="500" y="247" textAnchor="middle" fill="#fff" fontSize="12" fontFamily="var(--font-mono), monospace" fontWeight="700" letterSpacing="2">CROSSAGENT ROUTER</text>
                  <text x="500" y="266" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1">decides: native vs api</text>
                </g>
                {/* NATIVE ROUTE */}
                <g className="ca-node" style={{ animationDelay: '0.45s' }}>
                  <rect x="100" y="350" width="280" height="60" rx="8" fill="rgba(74,222,128,0.08)" stroke="rgba(74,222,128,0.4)" />
                  <circle cx="125" cy="380" r="5" fill="#4ade80" />
                  <text x="240" y="377" textAnchor="middle" fill="#4ade80" fontSize="12" fontFamily="var(--font-mono), monospace" fontWeight="700" letterSpacing="2">NATIVE ROUTE · FREE</text>
                  <text x="240" y="396" textAnchor="middle" fill="rgba(74,222,128,0.5)" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1">your logged-in tabs</text>
                </g>
                {/* API ROUTE */}
                <g className="ca-node" style={{ animationDelay: '0.45s' }}>
                  <rect x="620" y="350" width="280" height="60" rx="8" fill="rgba(251,146,60,0.08)" stroke="rgba(251,146,60,0.4)" />
                  <circle cx="645" cy="380" r="5" fill="#fb923c" />
                  <text x="760" y="377" textAnchor="middle" fill="#fb923c" fontSize="12" fontFamily="var(--font-mono), monospace" fontWeight="700" letterSpacing="2">API ROUTE</text>
                  <text x="760" y="396" textAnchor="middle" fill="rgba(251,146,60,0.5)" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1">railway backend · hosted</text>
                </g>
                {/* NATIVE tabs */}
                <g className="ca-node" style={{ animationDelay: '0.6s' }}>
                  <rect x="140" y="450" width="200" height="34" rx="6" fill="rgba(218,119,86,0.08)" stroke="rgba(218,119,86,0.35)" />
                  <circle cx="160" cy="467" r="4" fill="#da7756" />
                  <text x="240" y="471" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1.5">CLAUDE TAB</text>
                </g>
                <g className="ca-node" style={{ animationDelay: '0.7s' }}>
                  <rect x="140" y="492" width="200" height="34" rx="6" fill="rgba(16,163,127,0.08)" stroke="rgba(16,163,127,0.35)" />
                  <circle cx="160" cy="509" r="4" fill="#10a37f" />
                  <text x="240" y="513" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1.5">CHATGPT TAB</text>
                </g>
                <g className="ca-node" style={{ animationDelay: '0.8s' }}>
                  <rect x="140" y="534" width="200" height="34" rx="6" fill="rgba(66,133,244,0.08)" stroke="rgba(66,133,244,0.35)" />
                  <circle cx="160" cy="551" r="4" fill="#4285f4" />
                  <text x="240" y="555" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1.5">GEMINI TAB</text>
                </g>
                {/* API providers */}
                <g className="ca-node" style={{ animationDelay: '0.6s' }}>
                  <rect x="660" y="450" width="200" height="34" rx="6" fill="rgba(251,146,60,0.06)" stroke="rgba(251,146,60,0.3)" />
                  <circle cx="680" cy="467" r="4" fill="#fb923c" />
                  <text x="760" y="471" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1.5">GROQ API</text>
                </g>
                <g className="ca-node" style={{ animationDelay: '0.7s' }}>
                  <rect x="660" y="492" width="200" height="34" rx="6" fill="rgba(218,119,86,0.08)" stroke="rgba(218,119,86,0.35)" />
                  <circle cx="680" cy="509" r="4" fill="#da7756" />
                  <text x="760" y="513" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1.5">CLAUDE API</text>
                </g>
                {/* RESPONSE */}
                <g className="ca-node" style={{ animationDelay: '0.95s' }}>
                  <rect x="380" y="625" width="240" height="40" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)" />
                  <text x="500" y="650" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="11" fontFamily="var(--font-mono), monospace" letterSpacing="2">RESPONSE</text>
                </g>
                {/* response -> panel+memory */}
                <line x1="500" y1="665" x2="500" y2="690" className="ca-flow" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <g className="ca-node" style={{ animationDelay: '1.1s' }}>
                  <rect x="320" y="688" width="360" height="26" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
                  <text x="500" y="706" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="2">PANEL + MEMORY (indexed, cross-session)</text>
                </g>
              </svg>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Agents grid ── */}
      <section style={{ padding: '120px 24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <Reveal>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: 16 }}>Supported</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 64, lineHeight: 1.1 }}>
              Every AI.<br />One protocol.
            </h2>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 12 }}>
            {AGENTS.concat({ name: '@copilot', color: '#0078d4', x: '0', y: '0', delay: 0 }).map((a, i) => (
              <Reveal key={a.name} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -6, background: 'rgba(255,255,255,0.06)' }}
                  transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
                  style={{
                    border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12,
                    padding: '20px 16px', textAlign: 'center', cursor: 'default',
                  }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.12, 1] }}
                    transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                    style={{ width: 32, height: 32, borderRadius: '50%', background: a.color, margin: '0 auto 12px', opacity: 0.9 }}
                  />
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.04em' }}>
                    {a.name}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Memory ── */}
      <section style={{ padding: '120px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.015)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <Reveal>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: 16 }}>Persistent memory</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 16, lineHeight: 1.1 }}>
              Your AI remembers<br />where it&apos;s been.
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.35)', marginBottom: 56, lineHeight: 1.7 }}>
              Every cross-agent conversation is stored and indexed. Next time you ask, it already knows.
            </p>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16,
              overflow: 'hidden', background: 'rgba(255,255,255,0.02)',
            }}
          >
            <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <motion.div
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80' }}
              />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                memory query — gemini.google.com
              </span>
            </div>
            <div style={{ padding: '24px', fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 2 }}>
              {[
                { who: 'you', text: 'Hey, did you go anywhere today?', color: 'rgba(255,255,255,0.3)' },
                { who: 'gemini', text: 'Yes — I was called into ChatGPT at 4:32 PM via crossagent.si. You asked me to critique a travel plan and find flights from JFK. The receipt is in your email.', color: '#4285f4' },
              ].map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.3, duration: 0.5 }}
                  style={{ display: 'flex', gap: 16, marginBottom: 8 }}
                >
                  <span style={{ color: r.color, minWidth: 60 }}>{r.who}</span>
                  <span style={{ color: 'rgba(255,255,255,0.7)' }}>{r.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── GitHub showcase ── */}
      <section style={{ padding: '120px 24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <Reveal>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: 16 }}>Open source</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 16, lineHeight: 1.1 }}>
              Built in public.
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.35)', marginBottom: 56, lineHeight: 1.7 }}>
              Infrastructure tools, not SaaS dashboards.
            </p>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 14,
            }}
          >
            {[
              { name: 'crossagent',     desc: "Tag any AI from any AI's chat. Native routing — your accounts, zero API key." },
              { name: 'competitor-inc', desc: '56-role autonomous AI company. Validates demand, ships software, operates it. Every irreversible action needs a human.' },
              { name: 'blip',           desc: 'UWB-verified proximity dating. Physics-confirmed meetings — not GPS-spoofable. iOS/SwiftUI.' },
              { name: 'fleetmind',      desc: 'Employee phones as a private AI inference cluster. No new hardware. Zero cloud cost.' },
              { name: 'plink',          desc: 'Post-payment advertising. Customer pays → webhook → OpenRTB bid → lock screen ad in 450ms.' },
              { name: 'agent-rails',    desc: 'Accountability layer for AI agents. What did it do, and who said it could? Apache-2.0.' },
            ].map((r, i) => (
              <Reveal key={r.name} delay={i * 0.08}>
                <motion.a
                  href={`https://github.com/TanmaySangam18/${r.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    y: -4,
                    borderColor: 'rgba(255,255,255,0.3)',
                    boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 20px 40px -20px rgba(218,119,86,0.25)',
                  }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    gap: 16,
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 14,
                    padding: '24px 22px',
                    minHeight: 150,
                    background: 'rgba(255,255,255,0.02)',
                    textDecoration: 'none', color: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700,
                      color: '#fff', letterSpacing: '-0.01em',
                    }}>
                      {r.name}
                    </span>
                    <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.3)', flexShrink: 0 }}>↗</span>
                  </div>
                  <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.5)', lineHeight: 1.55, margin: 0 }}>
                    {r.desc}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
                    github.com/TanmaySangam18/{r.name}
                  </div>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '160px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        {/* Ambient glow */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(218,119,86,0.3) 0%, rgba(66,133,244,0.2) 50%, transparent 70%)' }}
          />
        </div>
        <Reveal>
          <h2 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.0, marginBottom: 20 }}>
            Your agents.<br />One thread.
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.35)', marginBottom: 56, maxWidth: 360, margin: '0 auto 56px' }}>
            Install the extension. Tag any AI. Done.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            {/* Extension download — primary CTA */}
            <motion.a
              href="https://chromewebstore.google.com/detail/crossagentsi/placeholder"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                background: '#fff', color: '#000', padding: '16px 36px',
                fontSize: 16, fontWeight: 700, borderRadius: 10, textDecoration: 'none',
                letterSpacing: '-0.01em',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>
              Add to Chrome — it&apos;s free
            </motion.a>
            <SignedOut>
              <SignInButton mode="modal">
                <motion.button
                  whileHover={{ opacity: 0.7 }} whileTap={{ scale: 0.97 }}
                  style={{ background: 'none', color: 'rgba(255,255,255,0.4)', border: 'none', fontSize: 14, cursor: 'pointer', textDecoration: 'underline' }}
                >
                  Or sign in for dashboard access →
                </motion.button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard" style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', textDecoration: 'underline' }}>
                Go to dashboard →
              </Link>
            </SignedIn>
          </div>
        </Reveal>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px 24px' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(255,255,255,0.2)' }}>
          <span>crossagent.si</span>
          <div style={{ display: 'flex', gap: 24 }}>
            <Link href="/privacy" style={{ color: 'rgba(255,255,255,0.2)', textDecoration: 'none' }}>Privacy</Link>
            <Link href="/pricing" style={{ color: 'rgba(255,255,255,0.2)', textDecoration: 'none' }}>Pricing</Link>
            <span>your agents. your memory. your protocol.</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
