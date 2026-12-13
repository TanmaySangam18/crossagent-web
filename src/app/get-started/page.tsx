'use client'
import { useSignIn } from '@clerk/nextjs'
import { useState } from 'react'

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
      setError(err?.errors?.[0]?.message || 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '0 24px',
    }}>
      <div style={{ fontSize: 22, fontWeight: 600, color: '#fff', marginBottom: 56, letterSpacing: '-0.03em' }}>
        <span style={{ color: '#22c55e' }}>◈</span> engram
      </div>

      {!sent ? (
        <div style={{ width: '100%', maxWidth: 400, textAlign: 'center' }}>
          <h1 style={{
            fontSize: 38,
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '-0.04em',
            margin: '0 0 14px',
            lineHeight: 1.1,
          }}>
            Your AI agents,<br />now with memory.
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.45)', margin: '0 0 44px', lineHeight: 1.65 }}>
            Free during early access. No credit card.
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
                padding: '15px 18px',
                fontSize: 16,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 10,
                color: '#fff',
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.15s',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.5)' }}
              onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
            />
            {error && (
              <p style={{ color: '#f87171', fontSize: 13, margin: 0, textAlign: 'left' }}>{error}</p>
            )}
            <button
              type="submit"
              disabled={loading || !email.trim()}
              style={{
                padding: '15px',
                fontSize: 15,
                fontWeight: 600,
                background: loading || !email.trim() ? 'rgba(34,197,94,0.4)' : '#22c55e',
                color: '#000',
                border: 'none',
                borderRadius: 10,
                cursor: loading || !email.trim() ? 'not-allowed' : 'pointer',
                transition: 'background 0.15s',
                letterSpacing: '-0.01em',
              }}
            >
              {loading ? 'Sending…' : 'Get started free →'}
            </button>
          </form>

          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)', marginTop: 20, lineHeight: 1.6 }}>
            We&apos;ll email you a magic link. No password needed.
          </p>

          <div style={{ marginTop: 48, display: 'flex', justifyContent: 'center', gap: 32 }}>
            {['Claude', 'ChatGPT', 'Gemini', 'Grok', 'Perplexity'].map(a => (
              <span key={a} style={{ fontSize: 11, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.03em' }}>{a}</span>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', maxWidth: 400 }}>
          <div style={{
            width: 64,
            height: 64,
            background: 'rgba(34,197,94,0.1)',
            border: '1px solid rgba(34,197,94,0.3)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 28px',
            fontSize: 28,
          }}>✉</div>
          <h2 style={{
            fontSize: 30,
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '-0.03em',
            margin: '0 0 14px',
          }}>
            Check your inbox
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', margin: '0 0 10px', lineHeight: 1.6 }}>
            We sent a link to{' '}
            <strong style={{ color: '#fff', fontWeight: 500 }}>{email}</strong>
          </p>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.3)', lineHeight: 1.6 }}>
            Click it to get your API key instantly. No password, no forms.
          </p>
          <button
            onClick={() => { setSent(false); setEmail('') }}
            style={{
              marginTop: 28,
              background: 'none',
              border: 'none',
              color: 'rgba(255,255,255,0.3)',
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
  )
}
