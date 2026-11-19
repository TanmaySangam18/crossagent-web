'use client'
import { useUser, useAuth, UserButton } from '@clerk/nextjs'
import { useEffect, useState, useRef, useCallback } from 'react'
import Link from 'next/link'

interface Memory {
  id: string
  content: string
  mem_type: 'fact' | 'preference' | 'episode'
  category: string
  src_agent: string
  tgt_agent: string
  strength: number
  created_at: string
  expires_at: string | null
}

interface Space {
  id: string
  name: string
  description: string
  color: string
  created_at: string
}

const CAT_COLORS: Record<string, { bg: string; text: string }> = {
  work:        { bg: '#eff6ff', text: '#1d4ed8' },
  tech:        { bg: '#f5f3ff', text: '#7c3aed' },
  personal:    { bg: '#f0fdf4', text: '#065f46' },
  learning:    { bg: '#fffbeb', text: '#92400e' },
  preferences: { bg: '#fdf2f8', text: '#9d174d' },
  projects:    { bg: '#ecfdf5', text: '#065f46' },
  people:      { bg: '#faf5ff', text: '#6b21a8' },
  other:       { bg: '#f9fafb', text: '#6b7280' },
}

const AGENT_COLORS: Record<string, string> = {
  claude: '#da7756', chatgpt: '#10a37f', gemini: '#4285f4',
  perplexity: '#20808d', grok: '#1d9bf0', mistral: '#ff7000', manual: '#8b5cf6',
}

const TYPE_LABEL: Record<string, string> = { fact: 'Fact', preference: 'Preference', episode: 'Episode' }
const TYPE_COLOR: Record<string, { bg: string; text: string }> = {
  fact:       { bg: '#f0f4ff', text: '#3b5bdb' },
  preference: { bg: '#fff0f6', text: '#c2255c' },
  episode:    { bg: '#f0fff4', text: '#2f9e44' },
}

const SPACE_COLORS = ['#3b82f6', '#7c3aed', '#10b981', '#f59e0b', '#ef4444', '#ec4899']

function timeAgo(ts?: string) {
  if (!ts) return ''
  const diff = Date.now() - new Date(ts).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

type Tab = 'all' | 'fact' | 'preference' | 'episode'
type CatFilter = 'all' | 'work' | 'tech' | 'personal' | 'learning' | 'preferences' | 'projects' | 'people' | 'other'
const ALL_CATS: CatFilter[] = ['work', 'tech', 'personal', 'learning', 'preferences', 'projects', 'people', 'other']

export default function Memories() {
  const { user } = useUser()
  const { getToken } = useAuth()
  const [memories, setMemories] = useState<Memory[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState<Tab>('all')
  const [catFilter, setCatFilter] = useState<CatFilter>('all')
  const [deleting, setDeleting] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editContent, setEditContent] = useState('')
  const [saving, setSaving] = useState(false)
  const [showAdd, setShowAdd] = useState(false)
  const [addMode, setAddMode] = useState<'text' | 'url'>('text')
  const [addText, setAddText] = useState('')
  const [urlInput, setUrlInput] = useState('')
  const [adding, setAdding] = useState(false)
  const [importResult, setImportResult] = useState<number | null>(null)
  const addRef = useRef<HTMLTextAreaElement>(null)
  const urlRef = useRef<HTMLInputElement>(null)

  // Spaces state
  const [spaces, setSpaces] = useState<Space[]>([])
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null)
  const [showCreateSpace, setShowCreateSpace] = useState(false)
  const [newSpaceName, setNewSpaceName] = useState('')
  const [newSpaceColor, setNewSpaceColor] = useState('#3b82f6')
  const [spaceDropdown, setSpaceDropdown] = useState<string | null>(null)
  const [assigningId, setAssigningId] = useState<string | null>(null)

  const backend = process.env.NEXT_PUBLIC_BACKEND_URL

  const authFetch = useCallback(async (url: string, options: RequestInit = {}) => {
    const token = await getToken()
    return fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string> || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
  }, [getToken])

  const fetchMemories = useCallback(async (spaceId: string | null = null) => {
    if (!user?.id) return
    setLoading(true)
    try {
      const url = spaceId
        ? `${backend}/spaces/${spaceId}/memories`
        : `${backend}/memory/list`
      const r = await authFetch(url)
      const d = await r.json()
      setMemories(d.memories || [])
    } catch {
      setMemories([])
    } finally {
      setLoading(false)
    }
  }, [user?.id, backend, authFetch])

  const fetchSpaces = useCallback(async () => {
    if (!user?.id) return
    try {
      const r = await authFetch(`${backend}/spaces`)
      const d = await r.json()
      setSpaces(d.spaces || [])
    } catch {}
  }, [user?.id, backend, authFetch])

  useEffect(() => {
    if (!user?.id) return
    fetchSpaces()
  }, [fetchSpaces])

  useEffect(() => {
    fetchMemories(selectedSpace)
  }, [fetchMemories, selectedSpace])

  useEffect(() => {
    if (showAdd) {
      setTimeout(() => {
        if (addMode === 'text') addRef.current?.focus()
        else urlRef.current?.focus()
      }, 50)
    }
  }, [showAdd, addMode])

  // Close space dropdown on outside click
  useEffect(() => {
    if (!spaceDropdown) return
    const handler = () => setSpaceDropdown(null)
    setTimeout(() => document.addEventListener('click', handler), 0)
    return () => document.removeEventListener('click', handler)
  }, [spaceDropdown])

  async function deleteMemory(id: string) {
    if (!user?.id) return
    setDeleting(id)
    try {
      await authFetch(`${backend}/memory/delete/${id}`, { method: 'DELETE' })
      setMemories(prev => prev.filter(m => m.id !== id))
    } finally {
      setDeleting(null)
    }
  }

  function startEdit(m: Memory) { setEditingId(m.id); setEditContent(m.content) }

  async function saveEdit(id: string) {
    if (!user?.id || !editContent.trim()) return
    setSaving(true)
    try {
      await authFetch(`${backend}/memory/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ content: editContent.trim() }),
      })
      setMemories(prev => prev.map(m => m.id === id ? { ...m, content: editContent.trim() } : m))
      setEditingId(null)
    } finally {
      setSaving(false)
    }
  }

  async function addManual() {
    if (!user?.id || !addText.trim()) return
    setAdding(true)
    try {
      await authFetch(`${backend}/memory/manual`, {
        method: 'POST',
        body: JSON.stringify({ text: addText.trim() }),
      })
      await fetchMemories(selectedSpace)
      setAddText(''); setShowAdd(false)
    } finally { setAdding(false) }
  }

  async function importUrl() {
    if (!user?.id || !urlInput.trim()) return
    setAdding(true); setImportResult(null)
    try {
      const res = await authFetch(`${backend}/memory/import-url`, {
        method: 'POST',
        body: JSON.stringify({ url: urlInput.trim() }),
      })
      const data = await res.json()
      setImportResult(data.count ?? 0)
      await fetchMemories(selectedSpace)
      setUrlInput('')
    } finally { setAdding(false) }
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(memories, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url
    a.download = `crossagent-memories-${new Date().toISOString().slice(0, 10)}.json`
    a.click(); URL.revokeObjectURL(url)
  }

  // Spaces functions
  async function handleCreateSpace() {
    if (!user?.id || !newSpaceName.trim()) return
    try {
      const r = await authFetch(`${backend}/spaces`, {
        method: 'POST',
        body: JSON.stringify({ name: newSpaceName.trim(), color: newSpaceColor }),
      })
      const d = await r.json()
      if (d.space) { setSpaces(prev => [d.space, ...prev]); setNewSpaceName(''); setShowCreateSpace(false) }
    } catch {}
  }

  async function handleDeleteSpace(spaceId: string) {
    if (!user?.id) return
    await authFetch(`${backend}/spaces/${spaceId}`, { method: 'DELETE' })
    setSpaces(prev => prev.filter(s => s.id !== spaceId))
    if (selectedSpace === spaceId) setSelectedSpace(null)
  }

  async function assignToSpace(memoryId: string, spaceId: string | null) {
    if (!user?.id) return
    setAssigningId(memoryId)
    try {
      if (spaceId) {
        await authFetch(`${backend}/spaces/${spaceId}/assign`, {
          method: 'POST',
          body: JSON.stringify({ memoryId }),
        })
      } else {
        await authFetch(`${backend}/spaces/unassign`, {
          method: 'POST',
          body: JSON.stringify({ memoryId }),
        })
      }
      if (selectedSpace && spaceId !== selectedSpace) {
        setMemories(prev => prev.filter(m => m.id !== memoryId))
      }
      setSpaceDropdown(null)
    } finally { setAssigningId(null) }
  }

  const visible = memories.filter(m => {
    const matchTab = tab === 'all' || m.mem_type === tab
    const matchCat = catFilter === 'all' || (m.category || 'other') === catFilter
    const matchSearch = !search || m.content.toLowerCase().includes(search.toLowerCase()) ||
      m.src_agent.toLowerCase().includes(search.toLowerCase()) ||
      m.tgt_agent.toLowerCase().includes(search.toLowerCase())
    return matchTab && matchCat && matchSearch
  })

  const activeCats = ALL_CATS.filter(cat => memories.some(m => (m.category || 'other') === cat))
  const counts = {
    all: memories.length,
    fact: memories.filter(m => m.mem_type === 'fact').length,
    preference: memories.filter(m => m.mem_type === 'preference').length,
    episode: memories.filter(m => m.mem_type === 'episode').length,
  }
  const uniqueAgents = [...new Set(memories.map(m => m.tgt_agent).filter(Boolean))]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--white)' }}>
      <nav className="dash-nav">
        <div className="dash-nav-inner">
          <Link href="/" className="dash-logo"><span style={{ color: '#22c55e' }}>◈</span> engram</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            {[
              { href: '/dashboard', label: 'Dashboard' },
              { href: '/memories', label: 'Memories' },
              { href: '/patterns', label: 'Patterns' },
              { href: '/team', label: 'Team' },
              { href: '/security', label: 'Security' },
              { href: '/settings', label: 'Settings' },
            ].map(({ href, label }) => (
              <Link key={href} href={href} style={{ fontSize: 13, color: href === '/memories' ? '#fff' : 'var(--gray-600)', fontWeight: href === '/memories' ? 600 : 400, textDecoration: 'none' }}>{label}</Link>
            ))}
            <UserButton />
          </div>
        </div>
      </nav>

      <div style={{ display: 'flex', maxWidth: 1200, margin: '0 auto', paddingTop: 60 }}>

        {/* ── SPACES SIDEBAR ── */}
        <div style={{
          width: 220, flexShrink: 0, borderRight: '1px solid var(--gray-200)',
          minHeight: 'calc(100vh - 60px)', padding: '32px 0',
          position: 'sticky', top: 60, alignSelf: 'flex-start',
        }}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'var(--gray-400)', marginBottom: 8, padding: '0 20px' }}>
            Spaces
          </div>

          {/* All memories */}
          <button
            onClick={() => setSelectedSpace(null)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 20px', borderRadius: 0, fontSize: 13, cursor: 'pointer',
              fontWeight: !selectedSpace ? 700 : 400,
              background: !selectedSpace ? '#1a1a1a' : 'transparent',
              color: !selectedSpace ? '#ffffff' : 'var(--gray-600)',
              border: 'none', textAlign: 'left',
              borderLeft: !selectedSpace ? '2px solid #22c55e' : '2px solid transparent',
            }}
          >
            <span>🗂</span>
            <span style={{ flex: 1 }}>All memories</span>
          </button>

          {/* Space list */}
          <div style={{ marginTop: 4 }}>
            {spaces.map(space => (
              <div key={space.id} style={{ position: 'relative' }}>
                <button
                  onClick={() => setSelectedSpace(space.id)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 8,
                    padding: '8px 20px', fontSize: 13, cursor: 'pointer',
                    fontWeight: selectedSpace === space.id ? 700 : 400,
                    background: selectedSpace === space.id ? '#1a1a1a' : 'transparent',
                    color: selectedSpace === space.id ? '#ffffff' : 'var(--gray-600)',
                    border: 'none', textAlign: 'left',
                    borderLeft: selectedSpace === space.id ? `2px solid ${space.color}` : '2px solid transparent',
                  }}
                >
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: space.color, flexShrink: 0 }} />
                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {space.name}
                  </span>
                  <button
                    onClick={e => { e.stopPropagation(); handleDeleteSpace(space.id) }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-300)',
                      fontSize: 14, padding: '0 2px', lineHeight: 1, flexShrink: 0 }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#ef4444')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-300)')}
                    title="Delete space"
                  >×</button>
                </button>
              </div>
            ))}
          </div>

          {/* Create space */}
          <div style={{ padding: '12px 20px 0' }}>
            {!showCreateSpace ? (
              <button
                onClick={() => setShowCreateSpace(true)}
                style={{ background: 'none', border: '1px dashed var(--gray-200)', borderRadius: 7,
                  width: '100%', padding: '7px 10px', fontSize: 12, cursor: 'pointer',
                  color: 'var(--gray-400)', display: 'flex', alignItems: 'center', gap: 5 }}
              >
                + New space
              </button>
            ) : (
              <div style={{ border: '1px solid #1e1e1e', borderRadius: 8, padding: 10, background: '#111' }}>
                <input
                  autoFocus
                  value={newSpaceName}
                  onChange={e => setNewSpaceName(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') handleCreateSpace(); if (e.key === 'Escape') { setShowCreateSpace(false); setNewSpaceName('') } }}
                  placeholder="Space name..."
                  style={{ width: '100%', border: '1px solid #1e1e1e', borderRadius: 6,
                    padding: '6px 8px', fontSize: 12, outline: 'none', boxSizing: 'border-box', background: '#0d0d0d', color: '#fff' }}
                />
                <div style={{ display: 'flex', gap: 5, marginTop: 8, flexWrap: 'wrap' }}>
                  {SPACE_COLORS.map(c => (
                    <button key={c} onClick={() => setNewSpaceColor(c)} style={{
                      width: 16, height: 16, borderRadius: '50%', background: c, padding: 0, cursor: 'pointer',
                      border: newSpaceColor === c ? '2px solid var(--black)' : '2px solid transparent',
                    }} />
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 5, marginTop: 8 }}>
                  <button onClick={handleCreateSpace} disabled={!newSpaceName.trim()}
                    style={{ flex: 1, padding: '5px', borderRadius: 5, fontSize: 11, fontWeight: 700,
                      cursor: 'pointer', background: newSpaceName.trim() ? 'var(--black)' : 'var(--gray-200)',
                      color: newSpaceName.trim() ? 'var(--white)' : 'var(--gray-400)', border: 'none' }}>
                    Create
                  </button>
                  <button onClick={() => { setShowCreateSpace(false); setNewSpaceName('') }}
                    style={{ padding: '5px 8px', borderRadius: 5, fontSize: 11, cursor: 'pointer',
                      background: 'none', border: '1px solid var(--gray-200)', color: 'var(--gray-500)' }}>
                    ✕
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── MAIN CONTENT ── */}
        <div className="dash-body" style={{ flex: 1, minWidth: 0 }}>

          {/* Header */}
          <div className="dash-header">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <p className="dash-eyebrow" style={{ margin: 0 }}>Memory layer</p>
                  <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    background: 'var(--black)', color: 'var(--white)', padding: '2px 8px', borderRadius: 4 }}>
                    Engram
                  </span>
                  {selectedSpace && (
                    <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700,
                      letterSpacing: '0.08em', textTransform: 'uppercase', padding: '2px 8px', borderRadius: 4,
                      background: spaces.find(s => s.id === selectedSpace)?.color + '18',
                      color: spaces.find(s => s.id === selectedSpace)?.color }}>
                      {spaces.find(s => s.id === selectedSpace)?.name}
                    </span>
                  )}
                </div>
                <h1 className="dash-title">Your memories</h1>
                <p style={{ fontSize: 14, color: 'var(--gray-600)', marginTop: 8 }}>
                  {selectedSpace
                    ? `Memories in "${spaces.find(s => s.id === selectedSpace)?.name}"`
                    : 'Every cross-agent interaction, extracted and stored.'}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button onClick={exportJSON} disabled={memories.length === 0}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
                    borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                    background: 'var(--white)', color: 'var(--gray-600)',
                    border: '1px solid var(--gray-200)', transition: 'all 0.15s',
                    opacity: memories.length === 0 ? 0.4 : 1 }}
                  onMouseEnter={e => { if (memories.length) (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--black)' }}
                  onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--gray-200)'}
                >
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Export JSON
                </button>
                <button onClick={() => setShowAdd(v => !v)}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px',
                    borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer',
                    background: showAdd ? 'var(--gray-100)' : 'var(--black)',
                    color: showAdd ? 'var(--black)' : 'var(--white)',
                    border: '1px solid transparent', transition: 'all 0.15s' }}>
                  {showAdd ? '✕ Cancel' : '+ Add memory'}
                </button>
              </div>
            </div>
          </div>

          {/* Add / Import panel */}
          {showAdd && (
            <div style={{ border: '1px solid var(--gray-200)', borderRadius: 12, marginBottom: 24, overflow: 'hidden' }}>
              <div style={{ display: 'flex', borderBottom: '1px solid var(--gray-200)', background: '#fafafa' }}>
                {(['text', 'url'] as const).map(mode => (
                  <button key={mode} onClick={() => { setAddMode(mode); setImportResult(null) }}
                    style={{ flex: 1, padding: '12px 0', fontSize: 13, fontWeight: addMode === mode ? 700 : 400,
                      cursor: 'pointer', background: addMode === mode ? 'var(--white)' : 'transparent',
                      color: addMode === mode ? 'var(--black)' : 'var(--gray-500)',
                      border: 'none', borderBottom: addMode === mode ? '2px solid var(--black)' : '2px solid transparent',
                      transition: 'all 0.15s' }}>
                    {mode === 'text' ? '✎  Write a memory' : '🔗  Import from URL'}
                  </button>
                ))}
              </div>
              <div style={{ padding: '20px 24px', background: 'var(--white)' }}>
                {addMode === 'text' ? (
                  <>
                    <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 12 }}>
                      Write one fact, preference, or note about yourself.
                    </p>
                    <textarea ref={addRef} value={addText} onChange={e => setAddText(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) addManual() }}
                      placeholder="I prefer TypeScript over JavaScript for backend projects..."
                      style={{ width: '100%', border: '1px solid var(--gray-200)', borderRadius: 8,
                        padding: '10px 14px', fontSize: 14, outline: 'none', resize: 'vertical',
                        minHeight: 72, background: 'var(--white)', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
                      <button onClick={addManual} disabled={adding || !addText.trim()}
                        style={{ padding: '8px 20px', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer',
                          background: adding || !addText.trim() ? 'var(--gray-200)' : 'var(--black)',
                          color: adding || !addText.trim() ? 'var(--gray-400)' : 'var(--white)',
                          border: 'none', transition: 'all 0.15s' }}>
                        {adding ? 'Saving…' : 'Save memory ⌘↵'}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 12 }}>
                      Paste any URL — your LinkedIn, portfolio, GitHub, blog.
                    </p>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input ref={urlRef} value={urlInput} onChange={e => { setUrlInput(e.target.value); setImportResult(null) }}
                        onKeyDown={e => { if (e.key === 'Enter') importUrl() }}
                        placeholder="https://linkedin.com/in/yourname"
                        style={{ flex: 1, border: '1px solid var(--gray-200)', borderRadius: 8,
                          padding: '10px 14px', fontSize: 14, outline: 'none', background: 'var(--white)' }} />
                      <button onClick={importUrl} disabled={adding || !urlInput.trim()}
                        style={{ padding: '10px 20px', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer',
                          background: adding || !urlInput.trim() ? 'var(--gray-200)' : 'var(--black)',
                          color: adding || !urlInput.trim() ? 'var(--gray-400)' : 'var(--white)',
                          border: 'none', whiteSpace: 'nowrap', transition: 'all 0.15s' }}>
                        {adding ? 'Importing…' : 'Import'}
                      </button>
                    </div>
                    {importResult !== null && (
                      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 8, fontSize: 13,
                        background: importResult > 0 ? '#f0fff4' : '#fff8f0',
                        color: importResult > 0 ? '#2f9e44' : '#e67700',
                        border: `1px solid ${importResult > 0 ? '#b2f2bb' : '#ffd8a8'}` }}>
                        {importResult > 0
                          ? `✓ Extracted ${importResult} memor${importResult === 1 ? 'y' : 'ies'} from that page.`
                          : 'Nothing user-specific found. Try your LinkedIn or portfolio.'}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 28 }}>
            {[
              { label: 'Total', value: memories.length },
              { label: 'Agents', value: uniqueAgents.length },
              { label: 'This month', value: memories.filter(m => {
                const d = new Date(m.created_at); const now = new Date()
                return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
              }).length },
            ].map(s => (
              <div key={s.label} style={{ border: '1px solid var(--gray-200)', borderRadius: 12, padding: '20px 24px' }}>
                <p style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 4 }}>{s.value}</p>
                <p style={{ fontSize: 12, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Search */}
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search memories..."
            style={{ width: '100%', border: '1px solid var(--gray-200)', borderRadius: 8,
              padding: '10px 14px', fontSize: 14, outline: 'none',
              background: 'var(--white)', marginBottom: 16, boxSizing: 'border-box' }} />

          {/* Type tabs */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            {(['all', 'fact', 'preference', 'episode'] as Tab[]).map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{ padding: '5px 14px', borderRadius: 20, fontSize: 12, cursor: 'pointer',
                  fontFamily: 'var(--font-mono)', fontWeight: tab === t ? 700 : 400,
                  background: tab === t ? 'var(--black)' : 'var(--white)',
                  color: tab === t ? 'var(--white)' : 'var(--gray-500)',
                  border: tab === t ? '1px solid var(--black)' : '1px solid var(--gray-200)',
                  transition: 'all 0.15s' }}>
                {t === 'all' ? 'All' : TYPE_LABEL[t]} <span style={{ opacity: 0.55 }}>({counts[t]})</span>
              </button>
            ))}
          </div>

          {/* Category chips */}
          {activeCats.length > 0 && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 24 }}>
              <button onClick={() => setCatFilter('all')}
                style={{ padding: '3px 11px', borderRadius: 20, fontSize: 11, cursor: 'pointer',
                  fontFamily: 'var(--font-mono)', fontWeight: catFilter === 'all' ? 700 : 400,
                  background: catFilter === 'all' ? '#f1f5f9' : 'var(--white)',
                  color: catFilter === 'all' ? '#334155' : 'var(--gray-400)',
                  border: catFilter === 'all' ? '1px solid #cbd5e1' : '1px solid var(--gray-200)',
                  transition: 'all 0.15s' }}>
                All categories
              </button>
              {activeCats.map(cat => {
                const cc = CAT_COLORS[cat] || CAT_COLORS.other
                const isActive = catFilter === cat
                return (
                  <button key={cat} onClick={() => setCatFilter(cat)}
                    style={{ padding: '3px 11px', borderRadius: 20, fontSize: 11, cursor: 'pointer',
                      fontFamily: 'var(--font-mono)', textTransform: 'capitalize',
                      fontWeight: isActive ? 700 : 400,
                      background: isActive ? cc.bg : 'var(--white)',
                      color: isActive ? cc.text : 'var(--gray-400)',
                      border: isActive ? `1px solid ${cc.text}44` : '1px solid var(--gray-200)',
                      transition: 'all 0.15s' }}>
                    {cat}
                  </button>
                )
              })}
            </div>
          )}

          {/* Memory list */}
          {loading ? (
            <p style={{ textAlign: 'center', padding: 48, color: 'var(--gray-400)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
              loading memories...
            </p>
          ) : visible.length === 0 ? (
            <div style={{ border: '1px dashed var(--gray-200)', borderRadius: 12, padding: 48, textAlign: 'center' }}>
              <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>
                {memories.length === 0
                  ? selectedSpace ? 'No memories in this space yet' : 'No memories yet'
                  : 'No matches'}
              </p>
              <p style={{ fontSize: 14, color: 'var(--gray-400)' }}>
                {memories.length === 0 && !selectedSpace
                  ? 'Tag @claude or @gemini in any AI chat, or add one manually above.'
                  : memories.length === 0 && selectedSpace
                  ? 'Move memories here using the 📁 button on each memory card.'
                  : 'Try a different search or filter.'}
              </p>
            </div>
          ) : (
            <div style={{ border: '1px solid var(--gray-200)', borderRadius: 12, overflow: 'hidden' }}>
              {visible.map((m, i) => {
                const agentColor = AGENT_COLORS[m.tgt_agent?.toLowerCase()] || '#888'
                const typeStyle = TYPE_COLOR[m.mem_type] || TYPE_COLOR.fact
                const isEditing = editingId === m.id
                return (
                  <div key={m.id} style={{
                    padding: '18px 20px',
                    borderBottom: i < visible.length - 1 ? '1px solid var(--gray-200)' : 'none',
                    display: 'flex', gap: 16, alignItems: 'flex-start',
                    background: isEditing ? '#fafff9' : undefined, transition: 'background 0.15s',
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: agentColor, flexShrink: 0, marginTop: 7 }} />

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700,
                          textTransform: 'uppercase', letterSpacing: '0.08em',
                          background: typeStyle.bg, color: typeStyle.text, padding: '2px 7px', borderRadius: 4 }}>
                          {TYPE_LABEL[m.mem_type]}
                        </span>
                        {m.category && m.category !== 'other' && (
                          <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', textTransform: 'capitalize',
                            background: CAT_COLORS[m.category]?.bg || '#f9fafb',
                            color: CAT_COLORS[m.category]?.text || '#6b7280', padding: '2px 7px', borderRadius: 4 }}>
                            {m.category}
                          </span>
                        )}
                        {m.tgt_agent && m.tgt_agent !== 'manual' && (
                          <span style={{ fontSize: 12, color: 'var(--gray-500)', fontFamily: 'var(--font-mono)' }}>
                            @{m.tgt_agent}
                          </span>
                        )}
                        {m.src_agent === 'manual' && (
                          <span style={{ fontSize: 11, color: '#8b5cf6', fontFamily: 'var(--font-mono)', background: '#f5f3ff', padding: '1px 6px', borderRadius: 4 }}>
                            manual
                          </span>
                        )}
                        <span style={{ fontSize: 12, color: 'var(--gray-400)', marginLeft: 'auto' }}>{timeAgo(m.created_at)}</span>
                      </div>

                      {isEditing ? (
                        <div>
                          <textarea value={editContent} onChange={e => setEditContent(e.target.value)} autoFocus
                            onKeyDown={e => { if (e.key === 'Escape') setEditingId(null) }}
                            style={{ width: '100%', border: '1px solid #3b5bdb', borderRadius: 6,
                              padding: '8px 10px', fontSize: 14, outline: 'none', resize: 'vertical',
                              minHeight: 60, fontFamily: 'inherit', boxSizing: 'border-box', lineHeight: 1.6 }} />
                          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                            <button onClick={() => saveEdit(m.id)} disabled={saving}
                              style={{ padding: '5px 14px', borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: 'pointer',
                                background: 'var(--black)', color: 'var(--white)', border: 'none' }}>
                              {saving ? 'Saving…' : 'Save'}
                            </button>
                            <button onClick={() => setEditingId(null)}
                              style={{ padding: '5px 14px', borderRadius: 6, fontSize: 12, cursor: 'pointer',
                                background: 'none', color: 'var(--gray-500)', border: '1px solid var(--gray-200)' }}>
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--gray-900)', margin: 0, cursor: 'text' }}
                          title="Click to edit" onClick={() => startEdit(m)}>
                          {m.content}
                        </p>
                      )}
                    </div>

                    {/* Action buttons */}
                    {!isEditing && (
                      <div style={{ display: 'flex', gap: 2, flexShrink: 0, alignItems: 'center' }}>
                        {/* Move to space */}
                        <div style={{ position: 'relative' }}>
                          <button
                            onClick={e => { e.stopPropagation(); setSpaceDropdown(spaceDropdown === m.id ? null : m.id) }}
                            title="Move to space"
                            disabled={assigningId === m.id}
                            style={{ background: 'none', border: 'none', cursor: 'pointer',
                              color: 'var(--gray-300)', fontSize: 13, padding: '2px 5px',
                              borderRadius: 4, transition: 'color 0.15s', lineHeight: 1 }}
                            onMouseEnter={e => (e.currentTarget.style.color = '#7c3aed')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-300)')}
                          >📁</button>

                          {spaceDropdown === m.id && (
                            <div onClick={e => e.stopPropagation()} style={{
                              position: 'absolute', right: 0, top: '100%', marginTop: 4,
                              background: 'var(--white)', border: '1px solid var(--gray-200)',
                              borderRadius: 10, boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                              zIndex: 50, minWidth: 160, padding: '4px',
                            }}>
                              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
                                color: 'var(--gray-400)', padding: '6px 10px 4px' }}>
                                Move to space
                              </div>
                              <button onClick={() => assignToSpace(m.id, null)}
                                style={{ width: '100%', padding: '7px 10px', fontSize: 12, cursor: 'pointer',
                                  background: 'none', border: 'none', textAlign: 'left', borderRadius: 6,
                                  color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span style={{ fontSize: 14 }}>🗂</span> No space
                              </button>
                              {spaces.length === 0 && (
                                <div style={{ padding: '6px 10px', fontSize: 11, color: 'var(--gray-400)' }}>
                                  No spaces yet — create one in the sidebar
                                </div>
                              )}
                              {spaces.map(space => (
                                <button key={space.id} onClick={() => assignToSpace(m.id, space.id)}
                                  style={{ width: '100%', padding: '7px 10px', fontSize: 12, cursor: 'pointer',
                                    background: 'none', border: 'none', textAlign: 'left', borderRadius: 6,
                                    display: 'flex', alignItems: 'center', gap: 8, color: 'var(--gray-700)' }}>
                                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: space.color, flexShrink: 0 }} />
                                  {space.name}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <button onClick={() => startEdit(m)} title="Edit this memory"
                          style={{ background: 'none', border: 'none', cursor: 'pointer',
                            color: 'var(--gray-300)', fontSize: 14, padding: '2px 6px',
                            lineHeight: 1, borderRadius: 4, transition: 'color 0.15s' }}
                          onMouseEnter={e => (e.currentTarget.style.color = '#3b5bdb')}
                          onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-300)')}>✎</button>

                        <button onClick={() => deleteMemory(m.id)} disabled={deleting === m.id} title="Forget this memory"
                          style={{ background: 'none', border: 'none', cursor: 'pointer',
                            color: 'var(--gray-300)', fontSize: 16, padding: '2px 4px',
                            lineHeight: 1, borderRadius: 4, transition: 'color 0.15s' }}
                          onMouseEnter={e => (e.currentTarget.style.color = '#ef4444')}
                          onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-300)')}>
                          {deleting === m.id ? '…' : '×'}
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
