'use client'
import { SignedIn, SignedOut, SignInButton, useUser } from '@clerk/nextjs'
import Link from 'next/link'
import { useState } from 'react'

const ACCENT = '#22c55e'
const MONO = '"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, monospace'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    desc: 'Your accounts. Your AIs. Unlimited.',
    planKey: null,
    features: [
      'Memory layer across all 7 AI platforms',
      'Pattern intelligence — detects how you think',
      '7 platforms: Claude, ChatGPT, Gemini, Grok, Perplexity, Mistral, Copilot',
      '200 memory API calls/month',
      'Shared context across every AI session',
      'Personal cognitive fingerprint dashboard',
    ],
    cta: 'Get started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/month',
    desc: 'Power users who want persistence.',
    planKey: 'pro',
    features: [
      'Everything in Free',
      'Unlimited memory API calls',
      'Web dashboard + memory browser',
      'Email receipts for every interaction',
      'Full memory history & search',
      'Priority support',
    ],
    cta: 'Start Pro',
    highlight: true,
  },
  {
    name: 'Team',
    price: '$29',
    period: '/month',
    desc: 'For teams building with AI.',
    planKey: 'team',
    features: [
      'Everything in Pro',
      'Up to 5 seats',
      'Shared team memory',
      'API access',
      'Custom agent integrations',
      'Dedicated support',
    ],
    cta: 'Contact us',
    highlight: false,
  },
]

function PlanButton({ plan, highlight }: { plan: typeof plans[0]; highlight: boolean }) {
  const { user } = useUser()
  const [loading, setLoading] = useState(false)

  const btnStyle: React.CSSProperties = {
    width: '100%', padding: '12px 0', fontSize: 14, fontWeight: 600,
    borderRadius: 8, border: 'none', cursor: loading ? 'wait' : 'pointer',
    background: '#22c55e',
    color: '#000',
    opacity: loading ? 0.6 : 1,
    transition: 'opacity 0.15s',
    display: 'block', textAlign: 'center', textDecoration: 'none',
  }

  async function startCheckout() {
    if (!plan.planKey || !user) return
    setLoading(true)
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/stripe/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: plan.planKey,
          userId: user.id,
          userEmail: user.primaryEmailAddress?.emailAddress,
        }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert(data.error || 'Could not start checkout. Try again.')
        setLoading(false)
      }
    } catch {
      alert('Could not reach backend. Is it running?')
      setLoading(false)
    }
  }

  if (!plan.planKey) {
    return (
      <>
        <SignedOut>
          <SignInButton mode="modal">
            <button style={btnStyle}>{plan.cta}</button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <Link href="/dashboard" style={btnStyle}>{plan.cta}</Link>
        </SignedIn>
      </>
    )
  }

  return (
    <>
      <SignedOut>
        <SignInButton mode="modal">
          <button style={btnStyle}>{plan.cta}</button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        <button style={btnStyle} onClick={startCheckout} disabled={loading}>
          {loading ? 'Redirecting…' : plan.cta}
        </button>
      </SignedIn>
    </>
  )
}

export default function Pricing() {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a' }}>
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1e1e1e' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: '#fff', fontFamily: MONO, fontSize: 15, fontWeight: 500 }}>
            <span style={{ color: '#22c55e', fontSize: 16 }}>◈</span>
            crossagent.si
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Link href="/install" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Install</Link>
            <Link href="/changelog" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Changelog</Link>
            <Link href="/pricing" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Pricing</Link>
            <Link href="/docs" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Docs</Link>
            <SignedOut>
              <SignInButton mode="modal">
                <button style={{ background: '#22c55e', color: '#000', padding: '8px 16px', borderRadius: 7, fontSize: 14, fontWeight: 600, border: 'none', cursor: 'pointer' }}>Sign in</button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard" style={{ background: '#22c55e', color: '#000', padding: '8px 18px', borderRadius: 7, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>Dashboard</Link>
            </SignedIn>
          </div>
        </div>
      </nav>

      <div style={{ paddingTop: 80, paddingBottom: 80, paddingLeft: 24, paddingRight: 24 }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>

          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <p className="section-eyebrow" style={{ marginBottom: 16 }}>Pricing</p>
            <h1 style={{ fontSize: 'clamp(36px,6vw,64px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 20 }}>
              Simple pricing.<br />Powerful protocol.
            </h1>
            <p style={{ fontSize: 16, color: '#888888', maxWidth: 440, margin: '0 auto' }}>
              Start free. Upgrade when you need more agents, more memory, or more receipts.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {plans.map(p => (
              <div key={p.name} style={{
                border: p.highlight ? '2px solid #22c55e' : '1px solid #1e1e1e',
                borderRadius: 16, overflow: 'hidden',
                background: p.highlight ? '#111' : '#0a0a0a',
                color: '#ffffff',
                display: 'flex', flexDirection: 'column',
              }}>
                <div style={{ padding: '32px 28px 24px', borderBottom: `1px solid ${p.highlight ? 'rgba(34,197,94,0.2)' : '#1e1e1e'}` }}>
                  <p style={{
                    fontFamily: MONO, fontSize: 11, letterSpacing: '0.12em',
                    textTransform: 'uppercase', marginBottom: 16,
                    color: p.highlight ? '#22c55e' : '#555555',
                  }}>{p.name}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
                    <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.04em' }}>{p.price}</span>
                    <span style={{ fontSize: 14, color: '#888888' }}>{p.period}</span>
                  </div>
                  <p style={{ fontSize: 14, color: '#888888' }}>{p.desc}</p>
                </div>
                <div style={{ padding: '24px 28px', flex: 1 }}>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {p.features.map(f => (
                      <li key={f} style={{ fontSize: 14, display: 'flex', gap: 10, alignItems: 'flex-start', color: '#aaaaaa' }}>
                        <span style={{ color: '#22c55e', flexShrink: 0, marginTop: 1 }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ padding: '0 28px 32px' }}>
                  <PlanButton plan={p} highlight={p.highlight} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 80 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 32, letterSpacing: '-0.02em', color: '#ffffff' }}>Common questions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid #1e1e1e', borderRadius: 12, overflow: 'hidden' }}>
              {[
                { q: 'How is native routing different from an API proxy?', a: 'Native routing sends your message directly to the AI\'s actual website using your own account — Claude sees it as your real message, ChatGPT uses your own free/paid tier, Gemini runs under your Google account. No API key needed, no usage limits, no markup on tokens. It\'s your existing subscriptions, bridged.' },
                { q: 'What counts as a memory API call?', a: 'Only when Crossagent stores or retrieves memories from the backend (for the web dashboard and cross-session recall). Native routing between tabs never touches the API and has no limit.' },
                { q: 'Is there a free trial for Pro?', a: 'The Free plan gives you the full memory and pattern engine across all 7 platforms, with 200 memory API calls/month. Upgrade to Pro when you need the full web dashboard, unlimited memory, and team features.' },
                { q: 'What are email receipts?', a: 'Every API-routed interaction sends you an email with proof of which AI responded, what it said, and when. Verifiable record of your cross-agent sessions.' },
              ].map((item, i, arr) => (
                <div key={i} style={{ padding: '24px 28px', borderBottom: i < arr.length - 1 ? '1px solid #1e1e1e' : 'none', background: '#0d0d0d' }}>
                  <p style={{ fontWeight: 600, marginBottom: 8, fontSize: 15, color: '#ffffff' }}>{item.q}</p>
                  <p style={{ fontSize: 14, color: '#888888', lineHeight: 1.65 }}>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
