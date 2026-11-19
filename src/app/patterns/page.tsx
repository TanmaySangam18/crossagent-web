'use client'
import { UserButton, useAuth } from '@clerk/nextjs'
import { useEffect, useState } from 'react'
import Link from 'next/link'

const API = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://backend-wine-phi-85.vercel.app'

const CAT_COLORS: Record<string, string> = {
  work: '#2563eb', tech: '#7c3aed', personal: '#059669',
  learning: '#d97706', preferences: '#db2777', projects: '#ea580c',
  people: '#0891b2', other: '#6b7280',
}

const AI_COLORS: Record<string, string> = {
  claude: '#da7756', chatgpt: '#10a37f', gemini: '#4285f4',
  perplexity: '#20808d', grok: '#1d9bf0', mistral: '#ff7000',
  manual: '#6b7280', 'url-import': '#6b7280', 'text-import': '#6b7280',
}

interface Cluster {
  category: string
  label: string
  count: number
  recentCount: number
  velocity: number
  topMemories: string[]
  dominantAI: string
  aiBreakdown: Record<string, number>
}

interface CognitiveProfile {
  thinkingStyle: string
  aiPersonality: string
  workTempo: string
  fingerprint: string
}

interface PatternReport {
  dominant: Cluster | null
  clusters: Cluster[]
  prediction: string
  anomaly: string | null
  insight: string
  totalMemories: number
  aiDiversity: number
  generatedAt: string
  cognitiveProfile: CognitiveProfile
}

function VelocityBar({ velocity }: { velocity: number }) {
  const color = velocity > 0.6 ? '#22c55e' : velocity > 0.3 ? '#f59e0b' : '#6b7280'
  const label = velocity > 0.6 ? 'accelerating' : velocity > 0.3 ? 'active' : 'steady'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ flex: 1, height: 3, background: '#1a1a1a', borderRadius: 2 }}>
        <div style={{ width: `${velocity * 100}%`, height: '100%', background: color, borderRadius: 2 }} />
      </div>
      <span style={{ fontSize: 10, color, fontFamily: 'monospace', whiteSpace: 'nowrap' }}>{label}</span>
    </div>
  )
}

function PulsingDot({ color }: { color: string }) {
  return (
    <div style={{ position: 'relative', width: 8, height: 8, flexShrink: 0 }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: color, opacity: 0.3, animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite' }} />
      <div style={{ position: 'absolute', inset: 1, borderRadius: '50%', background: color }} />
    </div>
  )
}

export default function PatternsPage() {
  const { getToken } = useAuth()
  const [report, setReport] = useState<PatternReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const token = await getToken()
        const res = await fetch(`${API}/patterns`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error(await res.text())
        setReport(await res.json())
      } catch (e: any) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [getToken])

  const NAV = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/memories', label: 'Memories' },
    { href: '/patterns', label: 'Patterns' },
    { href: '/team', label: 'Team' },
    { href: '/security', label: 'Security' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#e5e5e5', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <style>{`@keyframes ping { 0%,100%{transform:scale(1);opacity:0.3} 50%{transform:scale(1.8);opacity:0} }`}</style>

      <nav style={{ borderBottom: '1px solid #1a1a1a', padding: '0 24px', display: 'flex', alignItems: 'center', height: 56, gap: 32 }}>
        <Link href="/dashboard" style={{ fontSize: 15, fontWeight: 700, color: '#fff', textDecoration: 'none', letterSpacing: '-0.3px' }}>
          engram
        </Link>
        <div style={{ display: 'flex', gap: 24, flex: 1 }}>
          {NAV.map(({ href, label }) => (
            <Link key={href} href={href} style={{
              fontSize: 13, color: href === '/patterns' ? '#fff' : '#555',
              textDecoration: 'none', fontWeight: href === '/patterns' ? 600 : 400,
              borderBottom: href === '/patterns' ? '2px solid #7c3aed' : '2px solid transparent',
              paddingBottom: 2,
            }}>{label}</Link>
          ))}
        </div>
        <UserButton />
      </nav>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '-0.5px' }}>Your Cognitive Profile</h1>
            <p style={{ fontSize: 13, color: '#555', margin: '4px 0 0' }}>
              How you think — derived from {report?.totalMemories ?? '…'} memories across your AI sessions
            </p>
          </div>
          {report && (
            <div style={{ fontSize: 11, color: '#333', fontFamily: 'monospace' }}>
              Generated {new Date(report.generatedAt).toLocaleTimeString()}
            </div>
          )}
        </div>

        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[200, 120, 80].map(h => (
              <div key={h} style={{ height: h, background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, animation: 'pulse 1.5s ease infinite' }} />
            ))}
          </div>
        )}

        {error && (
          <div style={{ padding: 24, background: '#1a0a0a', border: '1px solid #3a1a1a', borderRadius: 10, color: '#f87171', fontSize: 13 }}>
            {error}
          </div>
        )}

        {!loading && report && (
          <>
            {/* Cognitive Profile Identity Card */}
            {report.cognitiveProfile?.fingerprint && (
              <div style={{
                marginBottom: 20,
                padding: '20px 24px',
                background: 'linear-gradient(135deg, #0d0d1a 0%, #0a0a14 100%)',
                border: '1px solid rgba(124,58,237,0.2)',
                borderLeft: '3px solid #7c3aed',
                borderRadius: 12,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#7c3aed', fontFamily: 'monospace', letterSpacing: '0.12em' }}>COGNITIVE PROFILE</span>
                  <span style={{ fontSize: 10, color: '#2a2a3a', fontFamily: 'monospace' }}>
                    ENG-{(report.totalMemories * 7 + Math.round(report.aiDiversity * 100)).toString(16).toUpperCase().padStart(6, '0')}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' as const }}>
                  {report.cognitiveProfile.thinkingStyle && (
                    <span style={{ padding: '4px 10px', border: '1px solid rgba(124,58,237,0.25)', borderRadius: 5, fontSize: 12, color: '#a78bfa', fontFamily: 'monospace' }}>
                      {report.cognitiveProfile.thinkingStyle}
                    </span>
                  )}
                  {report.cognitiveProfile.aiPersonality && (
                    <span style={{ padding: '4px 10px', border: '1px solid rgba(37,99,235,0.25)', borderRadius: 5, fontSize: 12, color: '#60a5fa', fontFamily: 'monospace' }}>
                      {report.cognitiveProfile.aiPersonality}
                    </span>
                  )}
                  {report.cognitiveProfile.workTempo && (
                    <span style={{ padding: '4px 10px', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 5, fontSize: 12, color: '#4ade80', fontFamily: 'monospace' }}>
                      {report.cognitiveProfile.workTempo}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: 14, color: '#aaa', margin: 0, lineHeight: 1.65, fontStyle: 'italic' }}>
                  &ldquo;{report.insight}&rdquo;
                </p>
              </div>
            )}

            {/* Dominant pattern — the main signal */}
            {report.dominant ? (
              <div style={{
                marginBottom: 24,
                padding: '28px 32px',
                background: 'linear-gradient(135deg, #0d0d1a 0%, #111 100%)',
                border: `1px solid ${CAT_COLORS[report.dominant.category] || '#7c3aed'}33`,
                borderLeft: `3px solid ${CAT_COLORS[report.dominant.category] || '#7c3aed'}`,
                borderRadius: 12,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <PulsingDot color={CAT_COLORS[report.dominant.category] || '#7c3aed'} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: CAT_COLORS[report.dominant.category] || '#7c3aed', fontFamily: 'monospace', letterSpacing: '0.1em' }}>
                    DOMINANT PATTERN
                  </span>
                </div>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: '#fff', margin: '0 0 8px', letterSpacing: '-0.4px' }}>
                  {report.dominant.label}
                </h2>
                <p style={{ fontSize: 14, color: '#888', margin: '0 0 20px', lineHeight: 1.6 }}>
                  {report.insight}
                </p>
                <div style={{ display: 'flex', gap: 24, fontSize: 12 }}>
                  <div>
                    <span style={{ color: '#444' }}>Total</span>
                    <span style={{ color: '#fff', fontWeight: 700, marginLeft: 6, fontFamily: 'monospace' }}>{report.dominant.count}</span>
                  </div>
                  <div>
                    <span style={{ color: '#444' }}>This week</span>
                    <span style={{ color: '#22c55e', fontWeight: 700, marginLeft: 6, fontFamily: 'monospace' }}>+{report.dominant.recentCount}</span>
                  </div>
                  <div>
                    <span style={{ color: '#444' }}>Primary AI</span>
                    <span style={{ color: AI_COLORS[report.dominant.dominantAI] || '#888', fontWeight: 600, marginLeft: 6, textTransform: 'capitalize' }}>{report.dominant.dominantAI}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ marginBottom: 24, padding: 32, background: '#111', border: '1px solid #1e1e1e', borderRadius: 12, textAlign: 'center', color: '#444', fontSize: 14 }}>
                Not enough memories to detect a pattern yet. Keep using your AIs.
              </div>
            )}

            {/* Prediction + Anomaly row */}
            <div style={{ display: 'grid', gridTemplateColumns: report.anomaly ? '1fr 1fr' : '1fr', gap: 16, marginBottom: 24 }}>
              <div style={{ padding: '20px 24px', background: '#111', border: '1px solid #1e1e1e', borderRadius: 10 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#2563eb', fontFamily: 'monospace', letterSpacing: '0.1em', marginBottom: 10 }}>PREDICTION</div>
                <p style={{ fontSize: 14, color: '#ccc', margin: 0, lineHeight: 1.6 }}>{report.prediction}</p>
              </div>
              {report.anomaly && (
                <div style={{ padding: '20px 24px', background: '#111', border: '1px solid #ea580c33', borderRadius: 10 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#ea580c', fontFamily: 'monospace', letterSpacing: '0.1em', marginBottom: 10 }}>ANOMALY DETECTED</div>
                  <p style={{ fontSize: 14, color: '#ccc', margin: 0, lineHeight: 1.6 }}>{report.anomaly}</p>
                </div>
              )}
            </div>

            {/* Cluster grid */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 11, color: '#444', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>
                All clusters · {report.totalMemories} total memories
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
                {report.clusters.map(cluster => {
                  const color = CAT_COLORS[cluster.category] || '#6b7280'
                  const isExpanded = expanded === cluster.category
                  return (
                    <div
                      key={cluster.category}
                      onClick={() => setExpanded(isExpanded ? null : cluster.category)}
                      style={{
                        padding: '18px 20px',
                        background: '#111',
                        border: `1px solid ${isExpanded ? color + '44' : '#1e1e1e'}`,
                        borderTop: `2px solid ${color}`,
                        borderRadius: 10,
                        cursor: 'pointer',
                        transition: 'border-color 0.15s',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 2 }}>{cluster.label}</div>
                          <div style={{ fontSize: 10, color: '#444', fontFamily: 'monospace', textTransform: 'uppercase' }}>{cluster.category}</div>
                        </div>
                        <div style={{ fontSize: 20, fontWeight: 800, color, fontFamily: 'monospace', letterSpacing: '-0.5px' }}>{cluster.count}</div>
                      </div>

                      <VelocityBar velocity={cluster.velocity} />

                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 11, color: '#444' }}>
                        <span>+{cluster.recentCount} this week</span>
                        <span style={{ color: AI_COLORS[cluster.dominantAI] || '#888', textTransform: 'capitalize' }}>{cluster.dominantAI}</span>
                      </div>

                      {isExpanded && cluster.topMemories.length > 0 && (
                        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid #1a1a1a' }}>
                          <div style={{ fontSize: 10, color: '#444', marginBottom: 8, fontFamily: 'monospace', textTransform: 'uppercase' }}>Top memories</div>
                          {cluster.topMemories.map((m, i) => (
                            <div key={i} style={{ fontSize: 12, color: '#777', marginBottom: 6, paddingLeft: 10, borderLeft: `2px solid ${color}44`, lineHeight: 1.4 }}>
                              {m}
                            </div>
                          ))}
                          {Object.keys(cluster.aiBreakdown).length > 1 && (
                            <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                              {Object.entries(cluster.aiBreakdown).map(([ai, count]) => (
                                <span key={ai} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 4, background: (AI_COLORS[ai] || '#555') + '22', color: AI_COLORS[ai] || '#888', textTransform: 'capitalize' }}>
                                  {ai} {count}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* AI diversity bar */}
            <div style={{ padding: '20px 24px', background: '#111', border: '1px solid #1e1e1e', borderRadius: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 12 }}>
                <span style={{ color: '#888', fontWeight: 600 }}>AI Fingerprint</span>
                <span style={{ color: '#ccc', fontFamily: 'monospace' }}>
                  {report.cognitiveProfile?.aiPersonality || `${Math.round(report.aiDiversity * 100)}% coverage`}
                </span>
              </div>
              <div style={{ height: 6, background: '#1a1a1a', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: `${report.aiDiversity * 100}%`, height: '100%', background: 'linear-gradient(90deg, #2563eb, #7c3aed, #db2777)', borderRadius: 3 }} />
              </div>
              <div style={{ fontSize: 11, color: '#444', marginTop: 8 }}>
                {report.aiDiversity > 0.6
                  ? 'Multi-modal thinker — you use different AIs as distinct cognitive tools'
                  : report.aiDiversity > 0.3
                  ? 'Balanced — you have preferred AIs but explore across platforms'
                  : 'Specialist — you go deep with one or two AIs consistently'}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
