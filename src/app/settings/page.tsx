'use client'
import { UserButton, useAuth, useUser, OrganizationProfile } from '@clerk/nextjs'
import { useState } from 'react'
import Link from 'next/link'

export default function SettingsPage() {
  const { user } = useUser()
  const [tab, setTab] = useState<'sso' | 'org' | 'api'>('sso')

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#e5e5e5', fontFamily: 'system-ui,-apple-system,sans-serif' }}>
      <nav style={{ borderBottom: '1px solid #1a1a1a', padding: '0 24px', display: 'flex', alignItems: 'center', height: 56, gap: 32 }}>
        <Link href="/dashboard" style={{ fontSize: 15, fontWeight: 700, color: '#fff', textDecoration: 'none' }}>engram</Link>
        <div style={{ display: 'flex', gap: 24, flex: 1 }}>
          {['/dashboard', '/memories', '/patterns', '/team', '/security'].map(href => (
            <Link key={href} href={href} style={{ fontSize: 13, color: '#555', textDecoration: 'none' }}>
              {href.slice(1).charAt(0).toUpperCase() + href.slice(2)}
            </Link>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Settings</span>
          <UserButton />
        </div>
      </nav>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#fff', margin: 0 }}>Settings</h1>
          <p style={{ fontSize: 13, color: '#555', margin: '4px 0 0' }}>Enterprise SSO, organization management, and API access</p>
        </div>

        <div style={{ display: 'flex', gap: 2, marginBottom: 28, background: '#111', border: '1px solid #1e1e1e', borderRadius: 8, padding: 4, width: 'fit-content' }}>
          {([
            { key: 'sso', label: 'Enterprise SSO' },
            { key: 'org', label: 'Organization' },
            { key: 'api', label: 'API Access' },
          ] as const).map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ padding: '6px 16px', borderRadius: 6, border: 'none', cursor: 'pointer', background: tab === t.key ? '#1e1e1e' : 'transparent', color: tab === t.key ? '#fff' : '#555', fontSize: 13, fontWeight: tab === t.key ? 600 : 400 }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* ENTERPRISE SSO */}
        {tab === 'sso' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div style={{ width: 36, height: 36, background: '#1a1a3a', border: '1px solid #2a2a6a', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⊞</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Azure AD / Microsoft Entra ID</div>
                  <div style={{ fontSize: 12, color: '#555' }}>SAML 2.0 or OIDC — works with any Microsoft 365 tenant</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 11, color: '#059669', background: '#05966910', padding: '4px 10px', borderRadius: 4, border: '1px solid #05966930' }}>✓ SUPPORTED</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  {
                    step: '1', title: 'Register Engram in Azure Portal',
                    body: 'In Azure Active Directory → App registrations → New registration. Set redirect URI to: https://clerk.crossagentsi.vercel.app/v1/oauth_callback',
                  },
                  {
                    step: '2', title: 'Configure SAML or OIDC',
                    body: 'For SAML: download the federation metadata XML from Azure. For OIDC: copy the client ID, tenant ID, and client secret.',
                  },
                  {
                    step: '3', title: 'Send credentials to your Engram admin',
                    body: 'Email security@crossagent.si with your tenant domain (e.g., company.com), app credentials, and the email domain to enforce SSO on.',
                  },
                  {
                    step: '4', title: 'Domain verification + enforcement',
                    body: 'Your Engram admin configures the enterprise connection in Clerk. Users from your domain are automatically routed to Azure AD on sign-in. No password stored in Engram.',
                  },
                ].map(s => (
                  <div key={s.step} style={{ display: 'flex', gap: 16 }}>
                    <div style={{ width: 28, height: 28, background: '#1e1e1e', border: '1px solid #333', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0 }}>{s.step}</div>
                    <div style={{ paddingTop: 4 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 4 }}>{s.title}</div>
                      <div style={{ fontSize: 12, color: '#666', lineHeight: 1.6 }}>{s.body}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 24, padding: '14px 18px', background: '#0d0d0d', borderRadius: 8, border: '1px solid #1a1a1a' }}>
                <div style={{ fontSize: 12, color: '#555', marginBottom: 6 }}>Enterprise SSO contact</div>
                <a href="https://x.com/TanmaySangam18" target="_blank" rel="noreferrer" style={{ fontSize: 13, color: '#818cf8', textDecoration: 'none' }}>DM @TanmaySangam18 on X</a>
                <span style={{ fontSize: 12, color: '#444', marginLeft: 16 }}>→ typically configured within 24 hours</span>
              </div>
            </div>

            <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div style={{ width: 36, height: 36, background: '#1a2a1a', border: '1px solid #2a4a2a', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⬡</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Other Identity Providers</div>
                  <div style={{ fontSize: 12, color: '#555' }}>Okta, Google Workspace, PingFederate, any SAML 2.0 / OIDC IdP</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 11, color: '#059669', background: '#05966910', padding: '4px 10px', borderRadius: 4, border: '1px solid #05966930' }}>✓ SUPPORTED</div>
              </div>
              <div style={{ fontSize: 13, color: '#666', lineHeight: 1.7 }}>
                Engram uses Clerk for authentication, which supports enterprise connections with any SAML 2.0 or OIDC-compliant identity provider. The setup process is similar to Azure AD — register Engram as a service provider in your IdP, then send credentials to your Engram admin.
              </div>
              <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Okta', 'Google Workspace', 'OneLogin', 'PingFederate', 'JumpCloud', 'ADFS'].map(p => (
                  <span key={p} style={{ fontSize: 11, padding: '3px 10px', background: '#1e1e1e', border: '1px solid #2a2a2a', borderRadius: 4, color: '#888' }}>{p}</span>
                ))}
              </div>
            </div>

            <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 10, padding: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '.5px' }}>What SSO gives your security team</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  'Centralized identity — no Engram-managed passwords',
                  'Conditional Access policies enforced (MFA, device compliance)',
                  'Instant deprovisioning — revoke Azure AD access, Engram access gone',
                  'User provisioning via SCIM (auto-create/deactivate accounts)',
                  'Audit trail ties to your IdP user IDs, not email addresses',
                  'Satisfies SOC 2 CC6.1, ISO 27001 A.9 access control requirements',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', gap: 8, fontSize: 12, color: '#666', lineHeight: 1.5 }}>
                    <span style={{ color: '#059669', flexShrink: 0 }}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ORGANIZATION */}
        {tab === 'org' && (
          <div>
            <OrganizationProfile
              appearance={{
                elements: {
                  rootBox: { background: 'transparent' },
                  card: { background: '#111', border: '1px solid #1e1e1e', borderRadius: 12, boxShadow: 'none' },
                  navbar: { background: '#0d0d0d' },
                  navbarButton: { color: '#888' },
                  headerTitle: { color: '#fff' },
                  headerSubtitle: { color: '#555' },
                  formFieldLabel: { color: '#888' },
                  formFieldInput: { background: '#0d0d0d', border: '1px solid #2a2a2a', color: '#ccc' },
                  badge: { background: '#1e1e1e' },
                }
              }}
            />
          </div>
        )}

        {/* API ACCESS */}
        {tab === 'api' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 28 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 4 }}>API Keys</div>
              <div style={{ fontSize: 13, color: '#555', marginBottom: 20 }}>Manage your eng_ keys for the Chrome extension and MCP server.</div>
              <Link href="/dashboard" style={{ padding: '10px 20px', background: '#1e1e1e', border: '1px solid #333', borderRadius: 8, color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none', display: 'inline-block' }}>
                Manage API Keys →
              </Link>
            </div>
            <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 28 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 4 }}>MCP Server</div>
              <div style={{ fontSize: 13, color: '#555', marginBottom: 16 }}>Connect Claude Desktop or any MCP client to your Engram memory layer.</div>
              <div style={{ background: '#0d0d0d', borderRadius: 8, padding: '14px 16px', fontFamily: 'monospace', fontSize: 12, color: '#4ade80', border: '1px solid #1a1a1a', whiteSpace: 'pre' }}>{`{
  "mcpServers": {
    "engram": {
      "command": "npx",
      "args": ["-y", "@crossagent/mcp"],
      "env": { "ENGRAM_API_KEY": "eng_your_key" }
    }
  }
}`}</div>
            </div>
            <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 10, padding: 28 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 4 }}>Public API (v1)</div>
              <div style={{ fontSize: 13, color: '#555', marginBottom: 16 }}>ca_live_ keys for server-to-server integrations. Rate limited on Free plan.</div>
              <div style={{ display: 'flex', gap: 24, fontSize: 13, color: '#666' }}>
                <div><span style={{ color: '#fff', fontFamily: 'monospace' }}>POST /v1/memory</span> — store a memory</div>
                <div><span style={{ color: '#fff', fontFamily: 'monospace' }}>GET /v1/memory/search</span> — semantic search</div>
                <div><span style={{ color: '#fff', fontFamily: 'monospace' }}>POST /v1/ask</span> — natural language query</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
