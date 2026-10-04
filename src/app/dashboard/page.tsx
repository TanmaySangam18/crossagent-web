'use client'
import { UserButton, useUser } from '@clerk/nextjs'
import { useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

function UpgradeBanner() {
  const searchParams = useSearchParams()
  const upgraded = searchParams.get('upgraded')
  if (!upgraded) return null
  return (
    <div style={{
      background: '#dcfce7', borderBottom: '1px solid #bbf7d0',
      padding: '12px 24px', textAlign: 'center',
      fontSize: 14, color: '#166534', fontWeight: 500,
    }}>
      You are now on the <strong style={{ textTransform: 'capitalize' }}>{upgraded}</strong> plan. Welcome aboard!
    </div>
  )
}

export default function Dashboard() {
  const { user } = useUser()
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)

  async function askMemory() {
    if (!question.trim()) return
    setLoading(true)
    setAnswer('')
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/memory/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?.id, question }),
      })
      const data = await res.json()
      setAnswer(data.response || 'No response.')
    } catch {
      setAnswer('Could not reach backend. Is it running on localhost:3001?')
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--white)', display: 'flex', flexDirection: 'column' }}>
      {/* Upgrade success banner */}
      <Suspense>
        <UpgradeBanner />
      </Suspense>

      {/* Top nav */}
      <nav className="dash-nav">
        <div className="dash-nav-inner">
          <Link href="/" className="dash-logo">crossagent.si</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <Link href="/memories" style={{ fontSize: 14, color: 'var(--gray-600)' }}>Memories</Link>
            <Link href="/pricing" style={{ fontSize: 14, color: 'var(--gray-600)' }}>Pricing</Link>
            <UserButton />
          </div>
        </div>
      </nav>

      <div style={{ display: 'flex', flex: 1, paddingTop: 56 }}>
        {/* Sidebar */}
        <aside style={{
          width: 220, flexShrink: 0, borderRight: '1px solid var(--gray-200)',
          padding: '32px 16px', position: 'sticky', top: 56, height: 'calc(100vh - 56px)',
          background: 'var(--gray-50)',
        }}>
          <p style={{ fontSize: 11, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gray-400)', marginBottom: 12, paddingLeft: 12 }}>Navigation</p>
          {[
            { href: '/dashboard', label: 'Overview', active: true },
            { href: '/memories', label: 'Memories' },
            { href: '/pricing', label: 'Upgrade' },
          ].map(item => (
            <Link key={item.href} href={item.href} style={{
              display: 'block', padding: '8px 12px', borderRadius: 8, fontSize: 14,
              fontWeight: item.active ? 600 : 400,
              background: item.active ? 'var(--white)' : 'transparent',
              color: item.active ? 'var(--black)' : 'var(--gray-600)',
              border: item.active ? '1px solid var(--gray-200)' : '1px solid transparent',
              marginBottom: 4, textDecoration: 'none',
            }}>{item.label}</Link>
          ))}

          <div style={{ position: 'absolute', bottom: 24, left: 16, right: 16 }}>
            <div style={{ padding: '12px', borderRadius: 8, background: 'var(--black)', color: 'var(--white)' }}>
              <p style={{ fontSize: 11, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.4, marginBottom: 4 }}>Plan</p>
              <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Free tier</p>
              <Link href="/pricing" style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', textDecoration: 'underline' }}>Upgrade to Pro →</Link>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main style={{ flex: 1, padding: '40px 48px', maxWidth: 760 }}>
          <div style={{ marginBottom: 40 }}>
            <p className="dash-eyebrow">Overview</p>
            <h1 className="dash-title">Hey, {user?.firstName || 'there'}.</h1>
            <p style={{ fontSize: 14, color: 'var(--gray-600)', marginTop: 8 }}>
              Your cross-agent protocol is running. Tag @gemini, @claude, or @chatgpt in any AI chat.
            </p>
          </div>

          {/* Memory card */}
          <div className="card">
            <div className="card-header">
              <span className="card-label">Ask your memory</span>
              <span style={{ fontSize: 11, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)' }}>mem0 · powered</span>
            </div>
            <div className="card-body">
              <p className="card-desc">
                Your AI remembers every cross-agent interaction. Ask it anything about what was said, when, and by which AI.
              </p>
              <div className="input-row">
                <input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && askMemory()}
                  placeholder="Did Gemini go anywhere today?"
                />
                <button onClick={askMemory} disabled={loading}>
                  {loading ? '...' : 'Ask →'}
                </button>
              </div>
              {answer && (
                <div className="answer-block">
                  <p className="answer-label">response</p>
                  <p className="answer-text">{answer}</p>
                </div>
              )}
            </div>
          </div>

          {/* Extension setup */}
          <div className="card">
            <div className="card-header">
              <span className="card-label">Chrome Extension</span>
              <span style={{
                background: '#dcfce7', color: '#166534',
                fontSize: 11, padding: '3px 8px', borderRadius: 4,
                fontFamily: 'var(--font-mono)', letterSpacing: '0.06em',
              }}>active</span>
            </div>
            <div className="card-body">
              <p className="card-desc">
                Open the extension popup (click the crossagent icon in Chrome toolbar) and paste your user ID below to link your account.
              </p>
              <div className="id-row">
                <span style={{ color: 'var(--gray-400)', fontSize: 10, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>Your ID</span>
                <span className="id-value" style={{ fontSize: 11, wordBreak: 'break-all' }}>{user?.id || '—'}</span>
              </div>
              <p className="hint-text">Copy this into the extension → User ID field. Then enter your email for receipts.</p>
            </div>
          </div>

          {/* Workflow patterns */}
          <div className="card">
            <div className="card-header">
              <span className="card-label">Workflow patterns</span>
              <span style={{ fontSize: 11, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)' }}>copy & paste</span>
            </div>
            <div className="card-body" style={{ paddingBottom: 8 }}>
              {[
                {
                  label: 'Research + synthesize',
                  cmd: '@all What are the best AI coding assistants in 2025?',
                  desc: 'Asks every agent simultaneously. Claude synthesizes the best answer.',
                },
                {
                  label: 'Peer review',
                  cmd: '@claude review what chatgpt just said and point out any gaps.',
                  desc: 'Claude reads the current conversation thread and critiques the last response.',
                },
                {
                  label: 'Chain delegation',
                  cmd: '@gemini find 3 recent studies on sleep. @claude summarize them.',
                  desc: 'Gemini researches, then the reply auto-chains to Claude for synthesis.',
                },
                {
                  label: 'Assign roles',
                  cmd: 'Open the panel → Roles tab → set Claude = Researcher, ChatGPT = Coder.',
                  desc: 'Every message to that agent gets prefixed with the role context automatically.',
                },
              ].map(s => (
                <div key={s.label} style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 5 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gray-400)', flexShrink: 0, paddingTop: 3, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</span>
                  </div>
                  <div style={{ background: 'var(--gray-50)', border: '1px solid var(--gray-200)', borderRadius: 8, padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--gray-800)', marginBottom: 5 }}>
                    {s.cmd}
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--gray-500)', lineHeight: 1.5 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
