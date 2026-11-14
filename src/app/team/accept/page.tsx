'use client'
import { useAuth } from '@clerk/nextjs'
import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Suspense } from 'react'

const API = process.env.NEXT_PUBLIC_API_URL || 'https://backend-wine-phi-85.vercel.app'

function AcceptInner() {
  const { getToken, isLoaded, isSignedIn } = useAuth()
  const params = useSearchParams()
  const router = useRouter()
  const token = params.get('token')
  const [status, setStatus] = useState<'loading' | 'accepting' | 'done' | 'error'>('loading')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    if (!isLoaded) return
    if (!isSignedIn) {
      window.location.href = `/sign-in?redirect_url=${encodeURIComponent(window.location.href)}`
      return
    }
    if (!token) { setStatus('error'); setMsg('No invite token found in this link.'); return }
    setStatus('accepting')

    getToken().then(async t => {
      const res = await fetch(`${API}/team/accept`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      const d = await res.json()
      if (res.ok) { setStatus('done'); setTimeout(() => router.push('/team'), 2000) }
      else { setStatus('error'); setMsg(d.error || 'Failed to accept invite.') }
    }).catch(e => { setStatus('error'); setMsg(e.message) })
  }, [isLoaded, isSignedIn, token, getToken, router])

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui,-apple-system,sans-serif' }}>
      <div style={{ maxWidth: 440, width: '100%', padding: 48, background: '#111', border: '1px solid #1e1e1e', borderRadius: 16, textAlign: 'center' }}>
        <div style={{ fontSize: 20, marginBottom: 24 }}>◈</div>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', margin: '0 0 12px', letterSpacing: '-0.4px' }}>
          {status === 'done' ? "You're in!" : status === 'error' ? 'Something went wrong' : 'Joining team…'}
        </h1>
        <p style={{ fontSize: 14, color: '#666', margin: 0, lineHeight: 1.6 }}>
          {status === 'done' ? 'Welcome to the team. Redirecting to your workspace…'
           : status === 'error' ? msg
           : 'Verifying your invite and adding you to the team…'}
        </p>
        {status === 'done' && (
          <div style={{ marginTop: 24 }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#10b98122', border: '2px solid #10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', fontSize: 22 }}>✓</div>
          </div>
        )}
        {status === 'error' && (
          <button onClick={() => router.push('/team')} style={{ marginTop: 24, padding: '10px 24px', background: '#fff', color: '#000', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            Go to Team
          </button>
        )}
      </div>
    </div>
  )
}

export default function AcceptPage() {
  return <Suspense><AcceptInner /></Suspense>
}
