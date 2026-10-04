'use client'
import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { SignedIn, SignedOut, SignInButton } from '@clerk/nextjs'
import Link from 'next/link'

// ─── Design tokens ────────────────────────────────────────────────────────────
const BG = '#ffffff'
const TEXT = '#111111'
const MUTED = '#666666'
const BORDER = '#e5e5e5'
const ACCENT = '#2563eb'
const CODE_BG = '#f5f5f5'
const MONO = 'var(--font-mono), ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace'
const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'

const AGENTS = [
  { name: '@claude',     color: '#da7756' },
  { name: '@chatgpt',    color: '#10a37f' },
  { name: '@gemini',     color: '#4285f4' },
  { name: '@perplexity', color: '#20808d' },
  { name: '@grok',       color: '#1d9bf0' },
  { name: '@mistral',    color: '#ff7000' },
  { name: '@copilot',    color: '#0078d4' },
]

const AGENT_ROWS = [
  { name: 'Claude',     native: '✓ Free', api: '✓',       site: 'claude.ai' },
  { name: 'ChatGPT',    native: '✓ Free', api: '—',       site: 'chatgpt.com' },
  { name: 'Gemini',     native: '✓ Free', api: '✓',       site: 'gemini.google.com' },
  { name: 'Perplexity', native: '✓ Free', api: '✓ Groq',  site: 'perplexity.ai' },
  { name: 'Grok',       native: '✓ Free', api: '✓ Groq',  site: 'grok.com' },
  { name: 'Mistral',    native: '✓ Free', api: '✓ Groq',  site: 'chat.mistral.ai' },
  { name: 'Copilot',    native: '✓ Free', api: '✓ Groq',  site: 'copilot.microsoft.com' },
]

const REPOS = [
  { name: 'crossagent',      desc: 'Chrome extension + web dashboard. Native routing between seven AI assistants.' },
  { name: 'competitor-inc',  desc: 'Scrapes competitor product pages, diffs weekly, posts changes to Slack.' },
  { name: 'blip',            desc: 'Lightweight uptime + log collector. One binary, SQLite, no cloud dependency.' },
  { name: 'fleetmind',       desc: 'Enterprise phone-fleet AI mesh with ECDH blind routing. Backend cannot decrypt.' },
  { name: 'plink',           desc: 'Payment-signal data layer for Indian merchants. Cashfree, Pine Labs, InMobi.' },
  { name: 'agent-rails',     desc: 'Minimal scaffold for building browser-resident AI agents without a server.' },
]

const NAV_LINKS = [
  { href: '/',          label: 'Home' },
  { href: '#routing',   label: 'Product' },
  { href: '/pricing',   label: 'Pricing' },
  { href: '#how',       label: 'Docs' },
]

const ON_THIS_PAGE = [
  { href: '#mission',  label: 'Mission' },
  { href: '#how',      label: 'How it works' },
  { href: '#routing',  label: 'Routing' },
  { href: '#agents',   label: 'Agents' },
  { href: '#built',    label: 'Built in public' },
  { href: '#careers',  label: 'Get started' },
]

const GH_URL = 'https://github.com/TanmaySangam18/crossagent-web'
const CWS_URL = 'https://chromewebstore.google.com/detail/crossagentsi/placeholder'

// ─── Shared helpers ───────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, y = 16 }: { children: React.ReactNode; delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontFamily: MONO,
        fontSize: 12,
        letterSpacing: '0.08em',
        color: MUTED,
        textTransform: 'uppercase',
        margin: 0,
        marginBottom: 16,
      }}
    >
      {children}
    </p>
  )
}

function SectionDivider() {
  return <div style={{ borderTop: `1px solid ${BORDER}`, margin: '64px 0 48px' }} />
}

function AgentPill({ name, color }: { name: string; color: string }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 10px',
        border: `1px solid ${BORDER}`,
        borderRadius: 999,
        fontFamily: MONO,
        fontSize: 12,
        color: TEXT,
        background: '#fff',
      }}
    >
      <span style={{ width: 7, height: 7, borderRadius: 999, background: color, display: 'inline-block' }} />
      {name}
    </span>
  )
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.3)',
            zIndex: 40,
          }}
          className="ca-sidebar-overlay"
        />
      )}
      <aside
        className="ca-sidebar"
        data-open={open}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          width: 220,
          background: '#ffffff',
          borderRight: `1px solid ${BORDER}`,
          padding: '28px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
          zIndex: 50,
          overflowY: 'auto',
        }}
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/"
            style={{
              fontFamily: MONO,
              fontSize: 14,
              fontWeight: 700,
              color: TEXT,
              textDecoration: 'none',
              letterSpacing: '-0.01em',
            }}
          >
            crossagent.si
          </Link>
        </motion.div>

        {/* Main nav */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {NAV_LINKS.map((link, i) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.05 + i * 0.04 }}
            >
              <Link
                href={link.href}
                style={{
                  display: 'block',
                  padding: '6px 0',
                  fontFamily: SANS,
                  fontSize: 14,
                  color: TEXT,
                  textDecoration: 'none',
                }}
                onClick={onClose}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
          <motion.a
            href="/dashboard"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.05 + NAV_LINKS.length * 0.04 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '6px 0',
              fontFamily: SANS,
              fontSize: 14,
              color: TEXT,
              textDecoration: 'none',
            }}
            onClick={onClose}
          >
            Console <span style={{ fontSize: 11, color: MUTED }}>↗</span>
          </motion.a>
        </nav>

        {/* On this page */}
        <div style={{ marginTop: 'auto', paddingTop: 24, borderTop: `1px solid ${BORDER}` }}>
          <p
            style={{
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: '0.1em',
              color: MUTED,
              textTransform: 'uppercase',
              margin: 0,
              marginBottom: 10,
            }}
          >
            On this page
          </p>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {ON_THIS_PAGE.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.2 + i * 0.03 }}
                style={{
                  fontFamily: SANS,
                  fontSize: 13,
                  color: MUTED,
                  textDecoration: 'none',
                  padding: '2px 0',
                }}
                onClick={onClose}
              >
                {link.label}
              </motion.a>
            ))}
          </nav>
        </div>
      </aside>
    </>
  )
}

// ─── Architecture diagram ─────────────────────────────────────────────────────
function ArchitectureDiagram() {
  return (
    <div
      style={{
        border: `1px dashed ${BORDER}`,
        borderRadius: 8,
        padding: 32,
        backgroundColor: '#fff',
        backgroundImage: 'radial-gradient(#e5e5e5 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        overflowX: 'auto',
      }}
    >
      <svg
        viewBox="0 0 720 300"
        width="100%"
        style={{ maxWidth: 680, display: 'block', margin: '0 auto', fontFamily: MONO }}
      >
        {/* Column labels */}
        <text x="80"  y="24" fill={MUTED} fontSize="10" letterSpacing="1.5" textAnchor="middle">RAW INPUT</text>
        <text x="360" y="24" fill={MUTED} fontSize="10" letterSpacing="1.5" textAnchor="middle">CROSSAGENT</text>
        <text x="640" y="24" fill={MUTED} fontSize="10" letterSpacing="1.5" textAnchor="middle">OUTPUT</text>

        {/* Input blocks (left) */}
        <motion.g
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <rect x="20" y="60" width="120" height="36" rx="4" fill="#fff" stroke={BORDER} />
          <text x="80" y="82" fill={TEXT} fontSize="11" textAnchor="middle">✉ @mention</text>

          <rect x="20" y="130" width="120" height="36" rx="4" fill="#fff" stroke={BORDER} />
          <text x="80" y="152" fill={TEXT} fontSize="11" textAnchor="middle">⊞ @all broadcast</text>

          <rect x="20" y="200" width="120" height="36" rx="4" fill="#fff" stroke={BORDER} />
          <text x="80" y="222" fill={TEXT} fontSize="11" textAnchor="middle">▸ panel input</text>
        </motion.g>

        {/* Center block */}
        <motion.g
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <rect x="220" y="50" width="280" height="200" rx="6" fill="#fff" stroke={TEXT} strokeWidth="1" />
          <text x="360" y="80"  fill={TEXT} fontSize="11" textAnchor="middle" fontWeight="600">NATIVE ROUTER</text>
          <line x1="240" y1="100" x2="480" y2="100" stroke={BORDER} />
          <text x="360" y="130" fill={TEXT} fontSize="11" textAnchor="middle">EXTENSION CORE</text>
          <line x1="240" y1="160" x2="480" y2="160" stroke={BORDER} />
          <text x="360" y="200" fill={TEXT} fontSize="11" textAnchor="middle">MEMORY + CONTEXT</text>
        </motion.g>

        {/* Output blocks (right) */}
        <motion.g
          initial={{ opacity: 0, x: 8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <rect x="580" y="90" width="120" height="54" rx="4" fill="#fff" stroke={BORDER} />
          <text x="640" y="110" fill={TEXT} fontSize="11" textAnchor="middle">👤 TARGET TAB</text>
          <text x="640" y="128" fill={MUTED} fontSize="9" textAnchor="middle">Claude · ChatGPT</text>
          <text x="640" y="140" fill={MUTED} fontSize="9" textAnchor="middle">Gemini · Grok</text>

          <rect x="580" y="170" width="120" height="54" rx="4" fill="#fff" stroke={BORDER} />
          <text x="640" y="190" fill={TEXT} fontSize="11" textAnchor="middle">🗄 PANEL</text>
          <text x="640" y="208" fill={MUTED} fontSize="9" textAnchor="middle">+ STORAGE</text>
        </motion.g>

        {/* Connecting lines */}
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* input -> center */}
          <line x1="140" y1="78"  x2="220" y2="110" stroke={MUTED} strokeDasharray="3 3" />
          <line x1="140" y1="148" x2="220" y2="150" stroke={MUTED} strokeDasharray="3 3" />
          <line x1="140" y1="218" x2="220" y2="190" stroke={MUTED} strokeDasharray="3 3" />
          {/* center -> output */}
          <line x1="500" y1="110" x2="580" y2="117" stroke={MUTED} strokeDasharray="3 3" />
          <line x1="500" y1="190" x2="580" y2="197" stroke={MUTED} strokeDasharray="3 3" />
        </motion.g>
      </svg>
    </div>
  )
}

// ─── Routing cards ────────────────────────────────────────────────────────────
function RouteCard({
  badge,
  badgeColor,
  title,
  icon,
  body,
}: {
  badge: string
  badgeColor: string
  title: string
  icon: string
  body: string
}) {
  return (
    <div
      style={{
        border: `1px solid ${BORDER}`,
        borderRadius: 8,
        padding: 24,
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 6,
            background: CODE_BG,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
          }}
        >
          {icon}
        </div>
        <span
          style={{
            fontFamily: MONO,
            fontSize: 10,
            letterSpacing: '0.08em',
            padding: '3px 8px',
            borderRadius: 4,
            background: badgeColor + '22',
            color: badgeColor,
            fontWeight: 600,
          }}
        >
          {badge}
        </span>
      </div>
      <h3 style={{ fontSize: 17, fontWeight: 600, margin: 0, color: TEXT, letterSpacing: '-0.01em' }}>
        {title}
      </h3>
      <p style={{ fontSize: 14, lineHeight: 1.65, color: MUTED, margin: 0 }}>{body}</p>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <div
      style={{
        minHeight: '100vh',
        background: BG,
        color: TEXT,
        fontFamily: SANS,
        fontSize: 16,
        lineHeight: 1.75,
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <style>{`
        html { scroll-behavior: smooth; }
        a { color: inherit; }
        .ca-main-link { color: ${ACCENT}; text-decoration: none; }
        .ca-main-link:hover { text-decoration: underline; }
        .ca-shell { display: flex; }
        .ca-content {
          flex: 1;
          margin-left: 220px;
          padding: 72px 48px 96px;
          display: flex;
          justify-content: center;
        }
        .ca-article { width: 100%; max-width: 680px; }
        .ca-hamburger {
          display: none;
          position: fixed;
          top: 16px;
          left: 16px;
          z-index: 60;
          background: #fff;
          border: 1px solid ${BORDER};
          border-radius: 6px;
          padding: 8px 10px;
          font-family: ${MONO};
          font-size: 13px;
          cursor: pointer;
        }
        .ca-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @media (max-width: 820px) {
          .ca-sidebar { transform: translateX(-100%); transition: transform .25s ease; }
          .ca-sidebar[data-open="true"] { transform: translateX(0); }
          .ca-sidebar-overlay { display: block; }
          .ca-content { margin-left: 0; padding: 72px 20px 72px; }
          .ca-hamburger { display: inline-block; }
          .ca-grid-2 { grid-template-columns: 1fr; }
        }
      `}</style>

      <button
        type="button"
        className="ca-hamburger"
        onClick={() => setNavOpen((v) => !v)}
        aria-label="Toggle navigation"
      >
        ☰ menu
      </button>

      <div className="ca-shell">
        <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />

        <main className="ca-content">
          <article className="ca-article">
            {/* ─── Hero ──────────────────────────────────────────────────── */}
            <section>
              <Reveal>
                <Eyebrow>Chrome Extension · v2.3.0</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1
                  style={{
                    fontSize: 48,
                    fontWeight: 700,
                    lineHeight: 1.1,
                    letterSpacing: '-0.025em',
                    margin: 0,
                    marginBottom: 24,
                    color: TEXT,
                  }}
                >
                  crossagent.si is building the default routing layer for cross-AI conversations.
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p style={{ fontSize: 17, lineHeight: 1.65, color: MUTED, margin: 0, marginBottom: 28 }}>
                  Available as a Chrome extension. Works with your existing accounts — Claude, ChatGPT,
                  Gemini, Perplexity, Grok, Mistral, Copilot.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap', marginBottom: 28 }}>
                  <a
                    href={CWS_URL}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '10px 18px',
                      background: TEXT,
                      color: '#fff',
                      borderRadius: 6,
                      textDecoration: 'none',
                      fontSize: 14,
                      fontWeight: 500,
                    }}
                  >
                    Add to Chrome →
                  </a>
                  <a
                    href="https://x.com/tanmaysangam18"
                    target="_blank"
                    rel="noreferrer"
                    className="ca-main-link"
                    style={{ fontSize: 14 }}
                  >
                    Talk to the builder ↗
                  </a>
                  <SignedOut>
                    <SignInButton mode="modal">
                      <button
                        type="button"
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          cursor: 'pointer',
                          fontSize: 14,
                          color: ACCENT,
                        }}
                      >
                        Sign in →
                      </button>
                    </SignInButton>
                  </SignedOut>
                  <SignedIn>
                    <Link href="/dashboard" className="ca-main-link" style={{ fontSize: 14 }}>
                      Go to dashboard →
                    </Link>
                  </SignedIn>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {AGENTS.map((a) => (
                    <AgentPill key={a.name} name={a.name} color={a.color} />
                  ))}
                </div>
              </Reveal>
            </section>

            {/* ─── Mission ──────────────────────────────────────────────── */}
            <section id="mission">
              <SectionDivider />
              <Reveal>
                <Eyebrow>Mission</Eyebrow>
                <h2
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    margin: 0,
                    marginBottom: 20,
                  }}
                >
                  One protocol. Every AI.
                </h2>
              </Reveal>
              <Reveal delay={0.05}>
                <p style={{ color: TEXT, margin: 0, marginBottom: 16 }}>
                  Every AI assistant lives in its own silo. ChatGPT cannot see what Claude knows. Gemini
                  cannot review what Perplexity found. You switch tabs, copy-paste, lose context, start
                  over.
                </p>
                <p style={{ color: TEXT, margin: 0, marginBottom: 16 }}>
                  Crossagent.si routes your messages natively — directly to the target AI&apos;s real tab,
                  using your own logged-in account. No API key. No token limits. No monthly bill for what
                  should be free.
                </p>
                <p style={{ color: TEXT, margin: 0 }}>
                  We handle the hard parts: intercepting keystrokes before the host AI sees them, finding
                  or opening the right tab in the background, waiting for streaming to finish, returning
                  the response into a unified panel.
                </p>
              </Reveal>
            </section>

            {/* ─── How it works ─────────────────────────────────────────── */}
            <section id="how">
              <SectionDivider />
              <Reveal>
                <Eyebrow>Routing Architecture</Eyebrow>
                <h2
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    margin: 0,
                    marginBottom: 16,
                  }}
                >
                  How it works.
                </h2>
                <p style={{ color: MUTED, margin: 0, marginBottom: 28 }}>
                  Your message never touches our servers when using native routing. It goes directly from
                  your browser to the target AI&apos;s tab.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <ArchitectureDiagram />
                <p
                  style={{
                    fontFamily: MONO,
                    fontSize: 12,
                    color: MUTED,
                    marginTop: 14,
                    textAlign: 'center',
                  }}
                >
                  Figure 1. Message enters Crossagent. The native router finds the target tab, injects
                  the message, waits for streaming, and returns the response to the panel. No data passes
                  through our servers.
                </p>
              </Reveal>
            </section>

            {/* ─── Routing modes ────────────────────────────────────────── */}
            <section id="routing">
              <SectionDivider />
              <Reveal>
                <Eyebrow>What we do</Eyebrow>
                <h2
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    margin: 0,
                    marginBottom: 24,
                  }}
                >
                  Three routing modes.
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="ca-grid-2">
                  <RouteCard
                    icon="⇆"
                    badge="FREE · UNLIMITED"
                    badgeColor="#16a34a"
                    title="Native routing"
                    body="Direct to the target AI's real tab. Uses your logged-in account. Claude university plan, ChatGPT free tier, Gemini free — all work."
                  />
                  <RouteCard
                    icon="⚡"
                    badge="200/mo FREE"
                    badgeColor="#ea580c"
                    title="API routing"
                    body="Fallback via Railway backend. Groq handles Perplexity, Grok, Mistral, Copilot. Real Claude and Gemini APIs when native fails."
                  />
                  <RouteCard
                    icon="☲"
                    badge="NATIVE"
                    badgeColor="#16a34a"
                    title="@all broadcast"
                    body="Sends to all 7 agents simultaneously. Claude synthesizes the responses into one answer automatically."
                  />
                </div>
              </Reveal>
            </section>

            {/* ─── Agents table ─────────────────────────────────────────── */}
            <section id="agents">
              <SectionDivider />
              <Reveal>
                <Eyebrow>Supported agents</Eyebrow>
                <h2
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    margin: 0,
                    marginBottom: 24,
                  }}
                >
                  Seven platforms. One panel.
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: 14,
                    fontFamily: SANS,
                  }}
                >
                  <thead>
                    <tr>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: '10px 8px',
                          borderBottom: `1px solid ${BORDER}`,
                          fontFamily: MONO,
                          fontSize: 11,
                          letterSpacing: '0.08em',
                          color: MUTED,
                          textTransform: 'uppercase',
                          fontWeight: 500,
                        }}
                      >
                        Agent
                      </th>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: '10px 8px',
                          borderBottom: `1px solid ${BORDER}`,
                          fontFamily: MONO,
                          fontSize: 11,
                          letterSpacing: '0.08em',
                          color: MUTED,
                          textTransform: 'uppercase',
                          fontWeight: 500,
                        }}
                      >
                        Native routing
                      </th>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: '10px 8px',
                          borderBottom: `1px solid ${BORDER}`,
                          fontFamily: MONO,
                          fontSize: 11,
                          letterSpacing: '0.08em',
                          color: MUTED,
                          textTransform: 'uppercase',
                          fontWeight: 500,
                        }}
                      >
                        API fallback
                      </th>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: '10px 8px',
                          borderBottom: `1px solid ${BORDER}`,
                          fontFamily: MONO,
                          fontSize: 11,
                          letterSpacing: '0.08em',
                          color: MUTED,
                          textTransform: 'uppercase',
                          fontWeight: 500,
                        }}
                      >
                        Site
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {AGENT_ROWS.map((row) => (
                      <tr key={row.name}>
                        <td style={{ padding: '12px 8px', borderBottom: `1px solid ${BORDER}`, color: TEXT, fontWeight: 500 }}>
                          {row.name}
                        </td>
                        <td style={{ padding: '12px 8px', borderBottom: `1px solid ${BORDER}`, color: TEXT }}>
                          {row.native}
                        </td>
                        <td style={{ padding: '12px 8px', borderBottom: `1px solid ${BORDER}`, color: TEXT }}>
                          {row.api}
                        </td>
                        <td
                          style={{
                            padding: '12px 8px',
                            borderBottom: `1px solid ${BORDER}`,
                            color: MUTED,
                            fontFamily: MONO,
                            fontSize: 13,
                          }}
                        >
                          {row.site}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
            </section>

            {/* ─── Built in public ──────────────────────────────────────── */}
            <section id="built">
              <SectionDivider />
              <Reveal>
                <Eyebrow>Built in public</Eyebrow>
                <h2
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    margin: 0,
                    marginBottom: 8,
                  }}
                >
                  More from the builder.
                </h2>
                <p style={{ color: MUTED, margin: 0, marginBottom: 24 }}>
                  Infrastructure tools, not SaaS dashboards.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <div>
                  {REPOS.map((repo, i) => (
                    <div
                      key={repo.name}
                      style={{
                        padding: '16px 0',
                        borderBottom: i === REPOS.length - 1 ? 'none' : `1px solid ${BORDER}`,
                      }}
                    >
                      <a
                        href={`https://github.com/TanmaySangam18/${repo.name}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontWeight: 600,
                          color: TEXT,
                          textDecoration: 'none',
                          fontSize: 15,
                        }}
                      >
                        {repo.name} <span style={{ fontSize: 11, color: MUTED }}>↗</span>
                      </a>
                      <p style={{ color: MUTED, fontSize: 14, margin: '4px 0 0' }}>{repo.desc}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>

            {/* ─── CTA ──────────────────────────────────────────────────── */}
            <section id="careers">
              <SectionDivider />
              <Reveal>
                <Eyebrow>Get started</Eyebrow>
                <h2
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    margin: 0,
                    marginBottom: 16,
                  }}
                >
                  Start tagging AIs.
                </h2>
                <p style={{ color: MUTED, margin: 0, marginBottom: 24 }}>
                  Install the extension. Open any AI chat. Type @claude, @gemini, or @all. Done.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <a
                  href={CWS_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'block',
                    maxWidth: 320,
                    textAlign: 'center',
                    padding: '12px 20px',
                    background: TEXT,
                    color: '#fff',
                    borderRadius: 6,
                    textDecoration: 'none',
                    fontSize: 14,
                    fontWeight: 500,
                    marginBottom: 14,
                  }}
                >
                  Add to Chrome — it&apos;s free →
                </a>
                <SignedOut>
                  <SignInButton mode="modal">
                    <button
                      type="button"
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        fontSize: 14,
                        color: ACCENT,
                      }}
                    >
                      or sign in for the web dashboard →
                    </button>
                  </SignInButton>
                </SignedOut>
                <SignedIn>
                  <Link href="/dashboard" className="ca-main-link" style={{ fontSize: 14 }}>
                    or open the web dashboard →
                  </Link>
                </SignedIn>
              </Reveal>
            </section>

            {/* ─── Footer ──────────────────────────────────────────────── */}
            <footer
              style={{
                marginTop: 64,
                paddingTop: 32,
                paddingBottom: 32,
                borderTop: `1px solid ${BORDER}`,
                fontSize: 13,
                color: '#999',
                display: 'flex',
                gap: 20,
                flexWrap: 'wrap',
              }}
            >
              <span>© 2026 crossagent.si</span>
              <Link href="/privacy" style={{ color: '#999', textDecoration: 'none' }}>
                Privacy
              </Link>
              <Link href="/pricing" style={{ color: '#999', textDecoration: 'none' }}>
                Pricing
              </Link>
              <a href={GH_URL} target="_blank" rel="noreferrer" style={{ color: '#999', textDecoration: 'none' }}>
                GitHub
              </a>
            </footer>
          </article>
        </main>
      </div>
    </div>
  )
}
