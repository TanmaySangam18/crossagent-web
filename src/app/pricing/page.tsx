import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

export const metadata = { title: 'Pricing — Engram' }

export default function PricingPage() {
  return (
    <MarketingLayout>

      <section style={{ padding: '120px 0 80px', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <h1 className="h1">Free.<br />For now.</h1>
          <p className="lead" style={{ maxWidth: 520 }}>
            Engram is in early access. Everything is open — no limits, no credit card, no tiers.
            We want you to use it, break it, and tell us what matters before we charge anything.
          </p>
          <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
            <Link href="/dashboard" className="btn btn-primary">Get your API key →</Link>
            <Link href="/docs" className="btn btn-ghost">Read the docs</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w" style={{ maxWidth: 640 }}>
          <div className="eyebrow">What's included</div>
          <h2 style={{ fontSize: 28, fontWeight: 500, letterSpacing: '-0.03em', marginBottom: 40 }}>Everything. Zero cost.</h2>
          {[
            ['Memory store & search', 'Unlimited ops during early access'],
            ['VPI Scanner', 'Unlimited — no API key required'],
            ['MCP server', 'Connect Claude Desktop, Cursor, any MCP client'],
            ['Causal receipt chain', 'Full ENGRAM v2 audit trail'],
            ['D/N plane separation', 'Capability state machine live in production'],
            ['API access', 'Full v1 REST API + SDK'],
          ].map(([label, note]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>{label}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)', marginTop: 4 }}>{note}</div>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)' }}>Free</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 0' }}>
        <div className="w" style={{ maxWidth: 640 }}>
          <div className="eyebrow">FAQ</div>
          {[
            { q: 'When does pricing start?', a: 'No timeline set. We\'ll announce pricing publicly with at least 30 days notice. Early users will get a founders rate.' },
            { q: 'Will there be a free tier permanently?', a: 'Yes. The scanner, MCP access, and a generous memory limit will stay free. We\'re building for developers first.' },
            { q: 'Can I self-host?', a: 'The backend is MIT licensed on GitHub. You can run your own instance and point the extension at it.' },
            { q: 'How do I give feedback?', a: 'DM @TanmaySangam18 on X or open an issue on GitHub. We read everything.' },
          ].map(({ q, a }) => (
            <div key={q} style={{ padding: '28px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 10 }}>{q}</div>
              <div style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7 }}>{a}</div>
            </div>
          ))}
        </div>
      </section>

    </MarketingLayout>
  )
}
