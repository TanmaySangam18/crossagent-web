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
    <main style={{ background: '#09090b', color: '#fff', overflowX: 'hidden' }}>

      {/* ── Nav ── */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(20px)',
          background: 'rgba(9,9,11,0.8)',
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
            background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, #09090b 100%)',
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
