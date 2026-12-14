'use client'
import { useSignIn } from '@clerk/nextjs'
import { useState } from 'react'
import Link from 'next/link'

export default function GetStartedPage() {
  const { signIn, isLoaded } = useSignIn()
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'email' | 'code' | 'done'>('email')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault()
    if (!isLoaded || !email.trim()) return
    setLoading(true)
    setError('')
    try {
      await signIn!.create({
        strategy: 'email_code',
        identifier: email.trim(),
      })
      setStep('code')
    } catch (err: any) {
      setError(err?.errors?.[0]?.longMessage || err?.errors?.[0]?.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  async function handleCode(e: React.FormEvent) {
    e.preventDefault()
    if (!isLoaded || !code.trim()) return
    setLoading(true)
    setError('')
    try {
      const result = await signIn!.attemptFirstFactor({
        strategy: 'email_code',
        code: code.trim(),
      })
      if (result.status === 'complete') {
        window.location.href = '/dashboard'
      }
    } catch (err: any) {
      setError(err?.errors?.[0]?.longMessage || err?.errors?.[0]?.message || 'Invalid code.')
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

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '80px 24px 0' }}>

        {step === 'email' && (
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

            <p style={{ fontSize: 17, color: 'var(--ink-68)', lineHeight: 1.65, margin: '0 0 40px' }}>
              ENGRAM enforces a machine-verified proof that no memory write can elevate your agent&apos;s capabilities. Free during early access.
            </p>

            <form onSubmit={handleEmail} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoFocus
                style={{
                  width: '100%', padding: '12px 16px', fontSize: 15,
                  background: '#fff', border: '1px solid var(--line)',
                  borderRadius: 'var(--radius)', color: 'var(--ink)',
                  outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s',
                  fontFamily: 'var(--font-sans)',
                }}
                onFocus={e => { e.currentTarget.style.borderColor = 'var(--blue)' }}
                onBlur={e => { e.currentTarget.style.borderColor = 'var(--line)' }}
              />
              {error && <p style={{ color: '#dc2626', fontSize: 13, margin: 0 }}>{error}</p>}
              <button
                type="submit"
                disabled={loading || !email.trim()}
                className="nav-btn"
                style={{ padding: '12px 20px', fontSize: 15, fontWeight: 600, opacity: loading || !email.trim() ? 0.5 : 1, borderRadius: 'var(--radius)' }}
              >
                {loading ? 'Sending…' : 'Get started free →'}
              </button>
            </form>

            <p style={{ fontSize: 13, color: 'var(--ink-45)', marginTop: 16 }}>
              We&apos;ll email you a 6-digit code. No password needed.
            </p>

            <div style={{ marginTop: 48, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              {['Claude', 'ChatGPT', 'Gemini', 'Grok', 'Perplexity'].map(a => (
                <span key={a} style={{ fontSize: 12, color: 'var(--ink-45)', letterSpacing: '0.03em', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>{a}</span>
              ))}
            </div>
          </>
        )}

        {step === 'code' && (
          <>
            <h1 style={{ fontSize: 40, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.04em', lineHeight: 1.1, margin: '0 0 16px' }}>
              Check your email.
            </h1>
            <p style={{ fontSize: 17, color: 'var(--ink-68)', lineHeight: 1.65, margin: '0 0 40px' }}>
              We sent a 6-digit code to <strong style={{ color: 'var(--ink)' }}>{email}</strong>
            </p>

            <form onSubmit={handleCode} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                type="text"
                inputMode="numeric"
                placeholder="000000"
                value={code}
                onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                required
                autoFocus
                style={{
                  width: '100%', padding: '12px 16px', fontSize: 24,
                  background: '#fff', border: '1px solid var(--line)',
                  borderRadius: 'var(--radius)', color: 'var(--ink)',
                  outline: 'none', boxSizing: 'border-box', letterSpacing: '0.3em',
                  fontFamily: 'var(--font-mono)', textAlign: 'center',
                  transition: 'border-color 0.15s',
                }}
                onFocus={e => { e.currentTarget.style.borderColor = 'var(--blue)' }}
                onBlur={e => { e.currentTarget.style.borderColor = 'var(--line)' }}
              />
              {error && <p style={{ color: '#dc2626', fontSize: 13, margin: 0 }}>{error}</p>}
              <button
                type="submit"
                disabled={loading || code.length < 6}
                className="nav-btn"
                style={{ padding: '12px 20px', fontSize: 15, fontWeight: 600, opacity: loading || code.length < 6 ? 0.5 : 1, borderRadius: 'var(--radius)' }}
              >
                {loading ? 'Verifying…' : 'Continue →'}
              </button>
            </form>

            <button
              onClick={() => { setStep('email'); setCode(''); setError('') }}
              style={{ marginTop: 20, background: 'none', border: 'none', color: 'var(--ink-45)', fontSize: 13, cursor: 'pointer', textDecoration: 'underline', padding: 0 }}
            >
              Use a different email
            </button>
          </>
        )}

      </div>
    </div>
  )
}
