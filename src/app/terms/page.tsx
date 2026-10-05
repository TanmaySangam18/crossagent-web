import Link from 'next/link'

export const metadata = { title: 'Terms of Service — Crossagent.si' }

const BG = '#ffffff'
const TEXT = '#0a0a0a'
const MUTED = '#666666'
const SUBTLE = '#444444'
const BORDER = '#e5e5e5'
const ACCENT = '#2563eb'
const MONO = '"SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Helvetica, Arial, sans-serif'

export default function Terms() {
  return (
    <div style={{ minHeight: '100vh', background: BG, color: TEXT, fontFamily: SANS }}>
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: TEXT, fontFamily: MONO, fontSize: 15, fontWeight: 600 }}>
            <span style={{ color: ACCENT, fontSize: 16 }}>◈</span>
            crossagent.si
          </Link>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <Link href="/privacy" style={{ fontSize: 13, color: SUBTLE, textDecoration: 'none' }}>Privacy Policy</Link>
            <Link href="/" style={{ fontSize: 13, color: SUBTLE, textDecoration: 'none' }}>← Back</Link>
          </div>
        </div>
      </nav>

      <main style={{ maxWidth: 680, margin: '0 auto', padding: '64px 32px 96px' }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: MUTED, marginBottom: 12, fontFamily: MONO }}>Legal</p>
        <h1 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.025em', marginBottom: 8, lineHeight: 1.15, color: TEXT }}>Terms of Service</h1>
        <p style={{ fontSize: 14, color: MUTED, marginBottom: 56 }}>Last updated: October 5, 2026 &nbsp;·&nbsp; Effective: October 5, 2026</p>

        {[
          {
            title: '1. Acceptance',
            body: `By downloading, installing, or using Crossagent.si ("the Extension", "the Service"), you agree to be bound by these Terms of Service. If you do not agree, do not install or use the Service. These terms apply to all users of the Extension, website, and API.`,
          },
          {
            title: '2. What Crossagent.si does',
            body: `Crossagent.si is a Chrome browser extension that routes messages between AI assistants (including Claude, ChatGPT, Gemini, Perplexity, Grok, Mistral, and Copilot) from inside their native chat interfaces. It does this by:\n\n• Native routing: injecting messages into the target AI's existing browser tab using your own logged-in account, without passing data through our servers.\n• API relay: routing messages through our Railway backend when native routing is unavailable (e.g. the target AI's tab is not open).\n• Memory (Engram): optionally storing a semantic summary of your cross-AI conversations in our database so future sessions have context.`,
          },
          {
            title: '3. Permitted use',
            body: `You may use the Service for personal and commercial purposes, subject to these terms. You agree not to:\n\n• Use the Service to violate any applicable law or regulation\n• Automate interactions with third-party AI services in a way that violates those services' own terms of use\n• Attempt to reverse-engineer, decompile, or extract the source code of the Service\n• Use the Service to transmit spam, malware, or harmful content\n• Circumvent any rate limits, usage caps, or access controls built into the Service\n• Resell or sublicense the Service without prior written permission`,
          },
          {
            title: '4. Third-party AI services',
            body: `The Service routes your messages to third-party AI platforms including OpenAI (ChatGPT), Anthropic (Claude), Google (Gemini), Perplexity AI, xAI (Grok), Mistral AI, and Microsoft (Copilot). Your use of those platforms is governed by their own terms of service and privacy policies. Crossagent.si is not affiliated with, endorsed by, or a partner of any of these companies. You are responsible for complying with the terms of each platform you access through the Service.`,
          },
          {
            title: '5. Accounts and user IDs',
            body: `The Extension assigns you a random user ID (prefixed "ca_") stored in chrome.storage.sync. This ID is used to store and retrieve your Engram memories. You are responsible for keeping this ID confidential. If you create an account on crossagent.si via Clerk, your Clerk user ID may be used instead. You may delete your account and all associated data by contacting privacy@crossagent.si.`,
          },
          {
            title: '6. Free tier and Pro tier',
            body: `The Service offers a free tier with up to 200 Engram memory API calls per month. Native routing (the default path) is unlimited and never counted against this cap. A Pro tier is available for purchase via Stripe, which removes the API call cap and enables additional dashboard features. Payments are processed by Stripe, Inc. We do not store your payment information. Subscription fees are non-refundable except where required by applicable law.`,
          },
          {
            title: '7. Availability and modifications',
            body: `We provide the Service on an "as is" and "as available" basis. We reserve the right to modify, suspend, or discontinue any part of the Service at any time, with or without notice. We may update these Terms at any time. Continued use of the Service after an update constitutes acceptance of the new Terms. We will post the updated date at the top of this page.`,
          },
          {
            title: '8. Disclaimer of warranties',
            body: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, CROSSAGENT.SI IS PROVIDED WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR THAT DEFECTS WILL BE CORRECTED. WE ARE NOT RESPONSIBLE FOR THE ACCURACY, AVAILABILITY, OR CONTENT OF ANY THIRD-PARTY AI RESPONSES ROUTED THROUGH THE SERVICE.`,
          },
          {
            title: '9. Limitation of liability',
            body: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, CROSSAGENT.SI AND ITS OPERATORS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM YOUR USE OF OR INABILITY TO USE THE SERVICE. OUR TOTAL LIABILITY FOR ANY CLAIMS ARISING OUT OF THESE TERMS SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE 12 MONTHS PRECEDING THE CLAIM, OR $10, WHICHEVER IS GREATER.`,
          },
          {
            title: '10. Governing law',
            body: `These Terms are governed by the laws of the Commonwealth of Massachusetts, United States, without regard to conflict of law provisions. Any disputes shall be resolved in the courts of Suffolk County, Massachusetts.`,
          },
          {
            title: '11. Contact',
            body: `For legal inquiries: legal@crossagent.si\nFor privacy or data deletion requests: privacy@crossagent.si\nFor general support: support@crossagent.si`,
          },
        ].map(({ title, body }) => (
          <section key={title} style={{ marginBottom: 44, paddingBottom: 44, borderBottom: `1px solid ${BORDER}` }}>
            <h2 style={{ fontSize: 18, fontWeight: 650, marginBottom: 12, color: TEXT, letterSpacing: '-0.01em' }}>{title}</h2>
            <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.8, whiteSpace: 'pre-line' }}>{body}</p>
          </section>
        ))}
      </main>

      <footer style={{ borderTop: `1px solid ${BORDER}`, padding: '24px 32px', background: BG }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: MUTED, flexWrap: 'wrap', gap: 16 }}>
          <div style={{ fontFamily: MONO }}>© 2026 crossagent.si · Boston, MA</div>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link href="/privacy" style={{ color: MUTED, textDecoration: 'none' }}>Privacy Policy</Link>
            <Link href="/" style={{ color: MUTED, textDecoration: 'none' }}>Home</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
