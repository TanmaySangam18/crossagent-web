'use client'
import Link from 'next/link'

const BG = '#0a0a0a'
const TEXT = '#ffffff'
const MUTED = '#888888'
const SUBTLE = '#aaaaaa'
const BORDER = '#1e1e1e'
const ACCENT = '#22c55e'
const MONO = '"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = 'system-ui,-apple-system,sans-serif'
const CWS_URL = '/install'

const posts = [
  {
    slug: 'origin',
    date: 'October 2, 2026',
    readTime: '4 min read',
    title: 'I built Crossagent in a weekend because I had 7 AI tabs open',
    excerpt: 'At some point I counted: ChatGPT, Claude, Gemini, Perplexity, Grok. Five tabs. And I was copy-pasting between all of them. That was the moment I decided to build the thing that should already exist.',
    tag: 'Origin',
    tagColor: '#6b21a8',
    tagBg: '#f5f3ff',
  },
  {
    slug: 'research',
    date: 'October 3, 2026',
    readTime: '5 min read',
    title: 'I searched Reddit for this problem. What I found was everyone.',
    excerpt: "Before writing a line of code I searched Reddit, Hacker News, Twitter, and DEV Community for anyone complaining about switching between AI tools. I expected a few posts. I found hundreds. Here's what people actually said.",
    tag: 'Research',
    tagColor: '#0369a1',
    tagBg: '#e0f2fe',
  },
  {
    slug: 'how-it-works',
    date: 'October 3, 2026',
    readTime: '6 min read',
    title: 'How @mention routing works: the technical story',
    excerpt: "When you type @claude inside ChatGPT and press Enter, a lot happens in under 300 milliseconds. Here's the exact sequence — every DOM selector, every Chrome API call, every polling loop — because I think you should be able to audit what a browser extension does to your data.",
    tag: 'Engineering',
    tagColor: '#15803d',
    tagBg: '#dcfce7',
  },
  {
    slug: 'why-native',
    date: 'October 4, 2026',
    readTime: '4 min read',
    title: 'Why we route natively — and what it means for your data',
    excerpt: "Most multi-AI tools route your messages through their own server, charge you per token, and store everything. Crossagent routes through your browser's own authenticated sessions instead. Here's why that decision changes everything about privacy, cost, and trust.",
    tag: 'Privacy',
    tagColor: '#b45309',
    tagBg: '#fef3c7',
  },
]

export default function Blog() {
  return (
    <div style={{ minHeight: '100vh', background: BG, fontFamily: SANS, color: TEXT }}>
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
            <Link href="/dashboard" style={{ background: '#22c55e', color: '#000', padding: '8px 18px', borderRadius: 7, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>Dashboard</Link>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '80px 32px' }}>
        <div style={{ marginBottom: 64 }}>
          <p style={{ fontFamily: MONO, fontSize: 11, color: MUTED, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 16px' }}>Blog</p>
          <h1 style={{ fontSize: 48, fontWeight: 600, letterSpacing: '-0.028em', margin: '0 0 16px', lineHeight: 1.1 }}>
            How Crossagent got built.
          </h1>
          <p style={{ fontSize: 17, color: MUTED, lineHeight: 1.6, margin: 0, maxWidth: 520 }}>
            Origin, research, engineering, and the decisions behind the product. Written as it happened.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, border: `1px solid ${BORDER}`, borderRadius: 14, overflow: 'hidden' }}>
          {posts.map((post, i) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{
                padding: '32px 36px',
                background: BG,
                borderBottom: i < posts.length - 1 ? `1px solid ${BORDER}` : 'none',
                cursor: 'pointer',
                transition: 'background 0.1s',
              }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = '#111'}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = BG}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, fontWeight: 600, fontFamily: MONO, background: post.tagBg, color: post.tagColor }}>
                    {post.tag}
                  </span>
                  <span style={{ fontSize: 12, color: MUTED, fontFamily: MONO }}>{post.date} · {post.readTime}</span>
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 600, color: TEXT, margin: '0 0 10px', letterSpacing: '-0.02em', lineHeight: 1.35 }}>
                  {post.title}
                </h2>
                <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.65, margin: '0 0 16px' }}>
                  {post.excerpt}
                </p>
                <span style={{ fontSize: 13, color: ACCENT }}>Read →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
