'use client'
import { useState } from 'react'
import MarketingLayout from '@/components/MarketingLayout'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', org: '', message: '' })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const { name, email, org, message } = form
    const subject = encodeURIComponent(`CrossAgent Sales Inquiry — ${org || name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nOrganization: ${org}\n\n${message}`)
    window.location.href = `mailto:sales@crossagentsi.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <MarketingLayout>
      <section style={{ padding: '100px 0' }}>
        <div className="w" style={{ maxWidth: 640 }}>
          <div className="eyebrow">Contact</div>
          <h1 style={{ fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 20 }}>
            Talk to an engineer.
          </h1>
          <p style={{ fontSize: 17, color: 'var(--muted)', marginBottom: 56, lineHeight: 1.7 }}>
            For enterprise deployments, federal briefings, or custom integrations — reach us directly. Response within one business day.
          </p>

          {submitted ? (
            <div className="card">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Mail client opened</div>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65 }}>
                Your default mail client should have opened with a draft. If not, email us at{' '}
                <a href="mailto:sales@crossagentsi.com" style={{ color: 'var(--text)' }}>sales@crossagentsi.com</a>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'var(--border)' }}>
              {[
                { key: 'name', label: 'Full Name', placeholder: 'Jane Smith', type: 'text' },
                { key: 'email', label: 'Work Email', placeholder: 'jane@acme.gov', type: 'email' },
                { key: 'org', label: 'Organization', placeholder: 'Acme Corp / DoD / etc.', type: 'text' },
              ].map((f, i) => (
                <div key={f.key} style={{ background: 'var(--bg)', padding: '20px 24px' }}>
                  <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    required={i < 2}
                    value={(form as Record<string, string>)[f.key]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    style={{ display: 'block', width: '100%', border: 'none', background: 'transparent', fontSize: 15, fontFamily: 'var(--font-sans)', color: 'var(--text)', outline: 'none' }}
                  />
                </div>
              ))}
              <div style={{ background: 'var(--bg)', padding: '20px 24px' }}>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
                  What do you need?
                </label>
                <textarea
                  rows={4}
                  placeholder="Deployment scale, compliance requirements, timeline…"
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  style={{ display: 'block', width: '100%', border: 'none', background: 'transparent', fontSize: 15, fontFamily: 'var(--font-sans)', color: 'var(--text)', outline: 'none', resize: 'vertical' }}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ borderRadius: 0, padding: '18px 24px', fontSize: 14, textAlign: 'left', justifyContent: 'flex-start' }}>
                Send →
              </button>
            </form>
          )}

          <div style={{ marginTop: 48, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)' }}>sales@crossagentsi.com</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)' }}>Response within 1 business day</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--dim)' }}>Federal inquiries handled separately</div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  )
}
