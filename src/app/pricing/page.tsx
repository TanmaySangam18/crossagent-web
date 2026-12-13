import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

export const metadata = { title: 'Pricing — CrossAgent' }

const TIERS = [
  {
    name: 'Developer',
    price: 'Free',
    note: 'No credit card required',
    features: [
      '500 memory operations / month',
      'Scanner — unlimited',
      'MCP server access',
      'Community support',
      '1 seat',
    ],
    cta: 'Get API Key',
    ctaHref: '/dashboard',
  },
  {
    name: 'Pro',
    price: '$29',
    note: 'per month',
    highlight: true,
    features: [
      '5,000 memory operations / month',
      'Everything in Developer',
      'Priority support',
      'Team vault',
      '3 seats',
    ],
    cta: 'Start Pro',
    ctaHref: '/dashboard',
  },
  {
    name: 'Team',
    price: '$99',
    note: 'per month',
    features: [
      '50,000 memory operations / month',
      'Everything in Pro',
      'SSO / SCIM provisioning',
      'Audit log export',
      '10 seats',
    ],
    cta: 'Start Team',
    ctaHref: '/contact',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    note: 'contact us',
    features: [
      'Unlimited operations',
      'Air-gapped / VPC deployment',
      'FedRAMP-aligned architecture',
      'Dedicated Customer Success Engineer',
      'Custom SLA',
    ],
    cta: 'Talk to us',
    ctaHref: '/contact',
  },
]

export default function PricingPage() {
  return (
    <MarketingLayout>

      {/* ── HERO ── */}
      <section style={{ padding: '100px 0 80px', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <h1 className="h1">Simple,<br />transparent pricing.</h1>
          <p className="lead">Start free. Scale when you need to.</p>
        </div>
      </section>

      {/* ── TIERS ── */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'var(--border)' }}>
            {TIERS.map((tier) => (
              <div key={tier.name} style={{
                background: tier.highlight ? 'rgba(255,255,255,0.04)' : 'var(--bg)',
                padding: '40px 32px',
              }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 12 }}>{tier.name}</div>
                <div style={{ fontSize: 36, fontWeight: 500, letterSpacing: '-0.03em', marginBottom: 4 }}>{tier.price}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)', marginBottom: 32 }}>{tier.note}</div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 40 }}>
                  {tier.features.map(f => (
                    <li key={f} style={{ fontSize: 14, color: 'var(--muted)', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--dim)', flexShrink: 0, marginTop: 2 }}>—</span>{f}
                    </li>
                  ))}
                </ul>
                <Link href={tier.ctaHref} className={`btn btn-sm ${tier.highlight ? 'btn-primary' : 'btn-ghost'}`}>
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── USAGE RATES ── */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w" style={{ maxWidth: 640 }}>
          <div className="eyebrow">Usage Rates</div>
          <h2 style={{ fontSize: 28, fontWeight: 500, letterSpacing: '-0.03em', marginBottom: 40 }}>Overage pricing</h2>
          {[
            ['Scanner scans', 'Free', 'Unlimited on all plans'],
            ['Memory operations', 'Included', 'Per plan limit'],
            ['Ask queries', 'Included', 'Per plan limit'],
            ['Memory ops overage', '$5', 'per million operations'],
          ].map(([label, price, note]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>{label}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)', marginTop: 4 }}>{note}</div>
              </div>
              <div style={{ fontSize: 20, fontWeight: 500, letterSpacing: '-0.02em' }}>{price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: '80px 0' }}>
        <div className="w" style={{ maxWidth: 640 }}>
          <div className="eyebrow">FAQ</div>
          {[
            { q: 'Is the scanner always free?', a: 'Yes. POST /memory/scan is free and requires no API key. Rate-limited at 100 requests/minute.' },
            { q: 'What counts as a memory operation?', a: 'Each store, search, ask, or digest request counts as one operation. Reads are free.' },
            { q: 'Can I self-host?', a: 'Enterprise plans support air-gapped and VPC deployments. Contact us for details.' },
            { q: 'Is the SDK open source?', a: 'The SDK client is MIT. The scanner core (scanner.ts) is Business Source License 1.1 — it converts to MIT in 2030.' },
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
