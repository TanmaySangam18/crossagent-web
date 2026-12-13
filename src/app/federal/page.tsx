import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

export const metadata = { title: 'Federal — CrossAgent' }

export default function FederalPage() {
  return (
    <MarketingLayout>

      <section style={{ padding: '100px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w">
          <div className="eyebrow">CrossAgent Federal · Classified Deployments</div>
          <h1 className="h1">Agent security for<br />classified environments.</h1>
          <p className="lead" style={{ marginBottom: 40 }}>
            CrossAgent Federal brings the full platform — Engram, Vault, Scanner — to air-gapped, IL4/IL5, and FedRAMP-aligned deployments. No data leaves your network.
          </p>
          <Link href="/contact" className="btn btn-primary">Request Federal Briefing</Link>
        </div>
      </section>

      <section className="sect">
        <div className="w">
          <div className="eyebrow">Federal Capabilities</div>
          <h2 className="h2">Built to meet the bar<br />your mission requires.</h2>
          <div className="grid-3" style={{ marginTop: 48 }}>
            {[
              { id: '01', name: 'Air-Gapped Deployment', desc: 'Full platform runs inside your classified network. No external calls, no shared infrastructure.' },
              { id: '02', name: 'FedRAMP Alignment', desc: 'Architecture designed with FedRAMP controls in mind. Pre-authorization discussions available with sponsoring agencies.' },
              { id: '03', name: 'IL4 / IL5 Configuration', desc: 'Memory isolation, audit trails, and access controls configurable to target IL4 and IL5 data handling requirements.' },
              { id: '04', name: 'Compliance Roadmap', desc: 'SOC 2 Type II and FedRAMP authorization are on the roadmap. Contact us to discuss your compliance timeline.' },
              { id: '05', name: 'SIEM Integration', desc: 'All scanner and vault events export to SIEM platforms including Splunk, Elastic, and Microsoft Sentinel.' },
              { id: '06', name: 'Dedicated CSE', desc: 'Customer Success Engineer embedded in onboarding. Ongoing POC support with agency-matched SLAs.' },
            ].map(c => (
              <div key={c.id} className="card">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--dim)', letterSpacing: '0.08em', marginBottom: 10 }}>{c.id}</div>
                <h3 className="h3">{c.name}</h3>
                <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0' }}>
        <div className="w" style={{ textAlign: 'center', maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>
          <h2 style={{ fontSize: 32, fontWeight: 500, letterSpacing: '-0.03em', marginBottom: 16 }}>Schedule a classified briefing.</h2>
          <p style={{ fontSize: 15, color: 'var(--muted)', marginBottom: 32, lineHeight: 1.7 }}>
            Procurement, architecture review, and FedRAMP pre-authorization discussions handled directly with engineering leadership.
          </p>
          <Link href="/contact" className="btn btn-primary">Contact Federal Team</Link>
        </div>
      </section>

    </MarketingLayout>
  )
}
