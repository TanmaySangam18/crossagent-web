'use client'
import { useSignIn } from '@clerk/nextjs'
import { useState } from 'react'
import Link from 'next/link'

export default function GetStartedPage() {
  const { signIn, isLoaded } = useSignIn()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isLoaded || !email.trim()) return
    setLoading(true)
    setError('')
    try {
      await signIn!.create({
        strategy: 'email_link',
        identifier: email.trim(),
        redirectUrl: `${window.location.origin}/dashboard`,
      })
      setSent(true)
    } catch (err: any) {
      setError(err?.errors?.[0]?.longMessage || err?.errors?.[0]?.message || 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--page)', fontFamily: 'var(--font-sans)' }}>

      {/* Nav */}
      <nav className="nav">
        <div className="nav-inner">
          <Link href="/home" className="nav-logo">
            <span style={{ color: 'var(--blue)', marginRight: 6 }}>◈</span>crossagent
          </Link>
          <div className="nav-right">
            <Link href="/docs" className="nav-link">Docs</Link>
            <Link href="/pricing" className="nav-link">Pricing</Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div style={{
        maxWidth: 480,
        margin: '0 auto',
        padding: '80px 24px 0',
      }}>

        {!sent ? (
          <>
            <div style={{
              display: 'inline-block',
              border: '1px solid var(--line)',
              borderRadius: 100,
              padding: '4px 14px',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--ink-68)',
              marginBottom: 32,
            }}>
              Free early access
            </div>

            <h1 style={{
              fontSize: 'clamp(36px, 6vw, 52px)',
              fontWeight: 700,
              color: 'var(--ink)',
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              margin: '0 0 16px',
            }}>
              Your AI agents,<br />now protected.
            </h1>

            <p style={{
              fontSize: 17,
              color: 'var(--ink-68)',
              lineHeight: 1.65,
              margin: '0 0 40px',
            }}>
              ENGRAM enforces a machine-verified proof that no memory write can elevate your agent&apos;s capabilities. Free during early access.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoFocus
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  fontSize: 15,
                  background: '#fff',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius)',
                  color: 'var(--ink)',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.15s',
                  fontFamily: 'var(--font-sans)',
                }}
                onFocus={e => { e.currentTarget.style.borderColor = 'var(--blue)' }}
                onBlur={e => { e.currentTarget.style.borderColor = 'var(--line)' }}
              />
              {error && (
                <p style={{ color: '#dc2626', fontSize: 13, margin: 0 }}>{error}</p>
              )}
              <button
                type="submit"
                disabled={loading || !email.trim()}
                className="nav-btn"
                style={{
                  padding: '12px 20px',
                  fontSize: 15,
                  fontWeight: 600,
                  opacity: loading || !email.trim() ? 0.5 : 1,
                  borderRadius: 'var(--radius)',
                }}
              >
                {loading ? 'Sending…' : 'Get started free →'}
              </button>
            </form>

            <p style={{ fontSize: 13, color: 'var(--ink-45)', marginTop: 16, lineHeight: 1.6 }}>
              We&apos;ll email you a magic link. No password needed.
            </p>

            <div style={{ marginTop: 48, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              {['Claude', 'ChatGPT', 'Gemini', 'Grok', 'Perplexity'].map(a => (
                <span key={a} style={{
                  fontSize: 12,
                  color: 'var(--ink-45)',
                  letterSpacing: '0.03em',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                }}>{a}</span>
              ))}
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', paddingTop: 40 }}>
            <div style={{
              width: 56,
              height: 56,
              background: 'rgba(23,92,212,0.08)',
              border: '1px solid rgba(23,92,212,0.2)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 28px',
              fontSize: 24,
            }}>✉</div>
            <h2 style={{
              fontSize: 32,
              fontWeight: 700,
              color: 'var(--ink)',
              letterSpacing: '-0.03em',
              margin: '0 0 14px',
            }}>
              Check your inbox
            </h2>
            <p style={{ fontSize: 16, color: 'var(--ink-68)', margin: '0 0 10px', lineHeight: 1.6 }}>
              We sent a link to{' '}
              <strong style={{ color: 'var(--ink)', fontWeight: 500 }}>{email}</strong>
            </p>
            <p style={{ fontSize: 14, color: 'var(--ink-45)', lineHeight: 1.6 }}>
              Click it to get your API key instantly.
            </p>
            <button
              onClick={() => { setSent(false); setEmail('') }}
              style={{
                marginTop: 28,
                background: 'none',
                border: 'none',
                color: 'var(--ink-45)',
                fontSize: 13,
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Use a different email
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
