import MarketingLayout from '@/components/MarketingLayout'

export const metadata = { title: 'Terms of Service — CrossAgent' }

const clauses = [
  { title: '1. Acceptance', body: `By downloading, installing, or using CrossAgent ("the Service"), you agree to be bound by these Terms of Service. If you do not agree, do not install or use the Service. These terms apply to all users of the Extension, website, and API.` },
  { title: '2. What CrossAgent does', body: `CrossAgent is a behavioral firewall for AI agents. The Service includes prompt injection detection, memory storage and semantic search, behavioral audit log with risk scoring, MCP server integration, and SDK access.` },
  { title: '3. Permitted use', body: `You may use the Service for personal and commercial purposes, subject to these terms. You agree not to violate any applicable law, attempt to reverse-engineer the Service, use the Service to transmit spam or malware, circumvent rate limits, or resell the Service without written permission.` },
  { title: '4. Third-party AI services', body: `The Service integrates with third-party AI platforms. Your use of those platforms is governed by their own terms of service. CrossAgent is not affiliated with or endorsed by any of these companies.` },
  { title: '5. Accounts', body: `Your account is tied to a unique user ID. You are responsible for keeping your API keys confidential. You may delete your account and all associated data by contacting sangam.d@northeastern.edu.` },
  { title: '6. Free tier and Pro tier', body: `The scanner (POST /memory/scan) is always free and unlimited. A Pro tier ($29/month) removes quotas and enables advanced features. Payments are processed by Stripe, Inc. We do not store payment information. Subscription fees are non-refundable except where required by law.` },
  { title: '7. Availability', body: `We provide the Service on an "as is" and "as available" basis. We reserve the right to modify, suspend, or discontinue any part of the Service at any time. We may update these Terms at any time; continued use constitutes acceptance.` },
  { title: '8. Disclaimer of warranties', body: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, THE SERVICE IS PROVIDED WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE.` },
  { title: '9. Limitation of liability', body: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, OUR TOTAL LIABILITY FOR ANY CLAIMS SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE 12 MONTHS PRECEDING THE CLAIM, OR $10, WHICHEVER IS GREATER.` },
  { title: '10. Governing law', body: `These Terms are governed by the laws of the Commonwealth of Massachusetts, United States. Any disputes shall be resolved in the courts of Suffolk County, Massachusetts.` },
  { title: '11. Contact', body: `Legal: sangam.d@northeastern.edu · Privacy: sangam.d@northeastern.edu · Support: sangam.d@northeastern.edu` },
]

export default function Terms() {
  return (
    <MarketingLayout>
      <section style={{ padding: '80px 0' }}>
        <div className="w prose">
          <div className="eyebrow">Legal</div>
          <h1 style={{ fontSize: 40, fontWeight: 500, letterSpacing: '-0.03em', marginBottom: 8, lineHeight: 1.1 }}>Terms of Service</h1>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)', marginBottom: 56 }}>Last updated: October 5, 2026 · Effective: October 5, 2026</p>
          {clauses.map(({ title, body }) => (
            <div key={title} style={{ marginBottom: 40, paddingBottom: 40, borderBottom: '1px solid var(--border)' }}>
              <h2 style={{ fontSize: 17, fontWeight: 500, marginBottom: 10 }}>{title}</h2>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{body}</p>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  )
}
