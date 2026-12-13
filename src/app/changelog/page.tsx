import Link from 'next/link'
import MarketingLayout from '@/components/MarketingLayout'

const ACCENT = '#22c55e'
const CWS_URL = '/install'

const entries = [
  {
    version: 'v2.9.0',
    date: 'November 19, 2026',
    label: 'Current',
    labelColor: '#137333',
    labelBg: '#e6f4ea',
    summary: 'Cognitive Firewall, prompt injection scanner, npm SDK, and admin dashboard.',
    groups: [
      {
        title: 'Security',
        items: [
          'Cognitive Firewall: 8-vector prompt injection scanner live at /demo (no auth required). Detects instruction_override, role_hijacking, context_extraction, data_exfiltration, encoded_payload, urgency_manipulation, chain_injection, indirect_injection.',
          'Score 0 = clean, <20 = suspicious, <50 = likely_injection, ≥50 = definite_injection. Each flag includes severity level and matched evidence.',
          'POST /memory/scan public endpoint — rate-limited 100 req/min. Integrates into CI pipelines and agent workflows via npm SDK.',
          'Scanner core is BSL 1.1 licensed (server-side only). Cannot be used as a competing hosted service without written permission.',
          'Palantir AIP Community Registry: PR #172 submitted — Engram listed as a third-party MCP server for AIP agent workflows.',
        ],
      },
      {
        title: 'SDK',
        items: [
          '@tanmaysangam018/crossagent@0.2.0 published to npm. 248 downloads in 13 days with zero paid marketing.',
          'SDK is a typed fetch wrapper for the Engram API (store, search, ask, relay, scan). Scan core stays server-side.',
          'Deprecated crossagent-memory (old package). Redirect message points to @tanmaysangam018/crossagent.',
        ],
      },
      {
        title: 'Admin',
        items: [
          'Admin dashboard at /admin: npm download stats (7d/30d/all-time), DAU/WAU/MAU, API calls by action, top users, scanner usage, hourly traffic bar chart, memory categories.',
          'Password-protected via x-admin-secret header — backend enforces authorization.',
          'All admin queries use Supabase JS client (HTTPS) — no direct Postgres dependency.',
        ],
      },
      {
        title: 'Landing',
        items: [
          'Cognitive Firewall section added to landing page: red-border terminal aesthetic, 8 attack vectors with severity colors, OWASP LLM01 / MITRE ATLAS / NSA AI Security credentialing.',
          'Nav tooltips added: each nav link shows what it leads to on hover.',
          'Footer link descriptors: each footer link now has a dim mono description beneath it.',
        ],
      },
    ],
  },
  {
    version: 'v2.8.0',
    date: 'November 16, 2026',
    label: 'Archive',
    labelColor: '#92400e',
    labelBg: '#fef3c7',
    summary: 'Enterprise-ready: SIEM webhooks, Edge extension, compliance PDF, and Azure AD SSO.',
    groups: [
      {
        title: 'Enterprise',
        items: [
          'SIEM webhook integrations: Splunk HEC, Azure Sentinel (Logic Apps), Slack, and PagerDuty. High-risk events (score ≥ 70) fire automatically — no polling.',
          'Azure AD / Microsoft Entra ID SSO support via SAML 2.0 and OIDC. Also supports Okta, Google Workspace, and any SAML 2.0 IdP.',
          'Compliance PDF export: one-click chain-of-custody audit report with risk scoring, anomaly summary, and full event table.',
          '/settings page: Enterprise SSO setup guide, organization management via Clerk, MCP server config reference.',
        ],
      },
      {
        title: 'Extension',
        items: [
          'Microsoft Edge extension: same codebase, adds Bing Chat and Microsoft 365 Copilot (m365.cloud.microsoft) host permissions.',
          'Edge packaging script (package-edge.sh) for Edge Add-ons Store submission.',
        ],
      },
    ],
  },
  {
    version: 'v2.7.0',
    date: 'November 14, 2026',
    label: 'Minor',
    labelColor: ACCENT,
    labelBg: '#052e16',
    summary: 'Real security audit log, real team invites, and real pattern intelligence. No more mock data.',
    groups: [
      {
        title: 'Security',
        items: [
          'Live audit trail: every store/search/ask/relay writes to PostgreSQL with risk score (0–100) and flags: SENSITIVE_TOPIC, OFF_HOURS, HIGH_VOLUME, AI_SWITCH.',
          'Live anomaly detection: HIGH_VOLUME (>15 calls/hr), AI_SWITCH (3+ AIs in 30 min), SENSITIVE_TOPIC (keyword match), OFF_HOURS (before 5am / after 10pm UTC).',
          'Real memory purge: DELETE /security/purge hits Supabase directly, with purge logged to audit trail.',
          '/security page rebuilt: live audit table, anomaly cards, real data controls. No fake military names.',
        ],
      },
      {
        title: 'Team',
        items: [
          'Real team invites: POST /team/invite generates crypto.randomBytes(32) token, sends email via Resend.',
          '/team/accept page: invite token → DB update → redirect to /team.',
          'Live activity feed: queries Supabase engram_memories for all team member user IDs.',
        ],
      },
      {
        title: 'Patterns',
        items: [
          '/patterns now fully live: real Gemini clustering — velocity, cluster labels, prediction, anomaly, cognitive fingerprint.',
          'pattern_signal MCP tool added: dedicated pattern intelligence call for any AI via Model Context Protocol.',
        ],
      },
    ],
  },
  {
    version: 'v2.6.0',
    date: 'November 5, 2026',
    label: 'Minor',
    labelColor: ACCENT,
    labelBg: '#052e16',
    summary: 'Backend migrated to Vercel, eng_ API key auth, and @all broadcast upgrades.',
    groups: [
      {
        title: 'Backend',
        items: [
          'Migrated from Railway to Vercel serverless (Hono.js). All endpoints: /memory/*, /relay, /mcp, /patterns, /stripe/*, /v1/*.',
          'Full eng_ API key authentication: SHA-256 hashed, stored in Supabase. Extension no longer sends userId/userEmail.',
          'requireAnyAuth middleware: accepts Clerk JWT or eng_ Bearer token in the same Authorization header.',
        ],
      },
      {
        title: 'Extension',
        items: [
          'Auth rewritten: chrome.storage.sync stores API key, all fetches use Authorization: Bearer eng_xxx.',
          '@all broadcast now uses Promise.allSettled() with individual timeout per agent.',
          'Popup shows API key status, memory count, and usage meter.',
        ],
      },
    ],
  },
  {
    version: 'v2.5.0',
    date: 'October 5, 2026',
    label: 'Archive',
    labelColor: '#92400e',
    labelBg: '#fef3c7',
    summary: 'Cross-tab native routing, onboarding overlay, and Pro tier launch.',
    groups: [
      {
        title: 'Routing',
        items: [
          'Native routing now works even when the target AI is on a different tab that was never opened — extension opens it in the background and restores last conversation URL.',
          'Improved DOM selectors for Perplexity, Grok, Mistral, and Copilot after UI changes.',
          'execCommand("insertText") is now the primary injection method, with fallback cascade.',
        ],
      },
      {
        title: 'Product',
        items: [
          'First-run onboarding overlay: guides new users through installing and using @mentions.',
          'Pro tier launched — unlimited memory API calls, full web dashboard, memory history search.',
          'Popup now shows API call count, memory count, and API cap with a usage bar.',
        ],
      },
    ],
  },
  {
    version: 'v2.3.2',
    date: 'October 5, 2026',
    label: 'Patch',
    labelColor: '#92400e',
    labelBg: '#fef3c7',
    summary: 'Stability fixes for Roles tab, Groq simulation, and @all synthesis.',
    groups: [
      {
        title: 'Fixes',
        items: [
          'Roles tab now live-refreshes when switching agents without reopening the panel.',
          '"Groq simulating X" note shown in panel header when API relay is used.',
          '@all synthesis now correctly uses native Claude rather than API relay when Claude tab is open.',
          'Send button detection improved: aria-label cascade → data-testid → proximity heuristic.',
        ],
      },
    ],
  },
  {
    version: 'v2.3.0',
    date: 'October 4, 2026',
    label: 'Minor',
    labelColor: ACCENT,
    labelBg: '#052e16',
    summary: '@all broadcast goes fully native across all 7 platforms.',
    groups: [
      {
        title: 'Broadcasting',
        items: [
          '@all now broadcasts to all 7 native agents simultaneously using Promise.allSettled().',
          'Synthesis prompt sent natively to Claude once all 7 responses arrive.',
          'Responses labelled by agent with coloured dot in the panel.',
        ],
      },
      {
        title: 'Agents',
        items: [
          'Perplexity, Grok, Mistral, and Copilot added to native routing.',
          'Natural language relay: "tell ChatGPT to write me a poem" — no @mention required.',
          'Auto-chain: if any agent response begins with @claude: ... it is forwarded automatically. Depth limit: 1.',
        ],
      },
    ],
  },
  {
    version: 'v2.2.0',
    date: 'October 4, 2026',
    label: 'Minor',
    labelColor: ACCENT,
    labelBg: '#052e16',
    summary: 'Memory UI, Agent Roles tab, and Engram memory types.',
    groups: [
      {
        title: 'Memory',
        items: [
          'Memory tab in panel: shows stored memories grouped by type — preferences, facts, episodes.',
          'Filter input at top to search by keyword.',
          'Each memory card shows source agent → target agent + date.',
          '× on any card permanently deletes that memory from the backend.',
        ],
      },
      {
        title: 'Roles',
        items: [
          'Agent Roles tab: assign Writer, Coder, Researcher, Analyst, Summarizer, or Translator to each agent.',
          'Roles are saved locally (chrome.storage.local) and persist across tabs and sessions.',
          'Role injected as system context before every outgoing message.',
        ],
      },
    ],
  },
  {
    version: 'v2.1.0',
    date: 'October 3, 2026',
    label: 'Minor',
    labelColor: ACCENT,
    labelBg: '#052e16',
    summary: 'Railway backend, 7-platform support, and Engram memory launch.',
    groups: [
      {
        title: 'Platforms',
        items: [
          'Expanded from 3 to 7 platforms: ChatGPT, Claude, Gemini, Perplexity, Grok, Mistral, Copilot.',
          'Background service worker (background.js) handles cross-tab routing via Chrome tabs API.',
          '@all broadcast introduced — sends to all available platforms simultaneously.',
        ],
      },
      {
        title: 'Backend',
        items: [
          'Railway backend launched: /relay, /memory/list, /memory/store, /memory/delete.',
          'Engram memory layer: POST /memory/store after every exchange, GET /memory/search before every message.',
          'Free tier: 200 memory API calls/month. Native routing: unlimited, never counted.',
          'Cross-tab history: up to 60 messages stored in chrome.storage.local with 300ms debounce.',
        ],
      },
    ],
  },
  {
    version: 'v1.0',
    date: 'October 3, 2026',
    label: 'Launch',
    labelColor: '#6b21a8',
    labelBg: '#f5f3ff',
    summary: 'First public release. ChatGPT, Claude, Gemini. No backend. @mention routing.',
    groups: [
      {
        title: 'Launch',
        items: [
          'Chrome extension with content script injected on ChatGPT, Claude, and Gemini.',
          '@mention routing: type @claude inside ChatGPT, Claude responds in a floating panel.',
          'No backend, no API key, no account required — fully local.',
          'Alt+Shift+C keyboard shortcut to open/close the panel.',
          '↗ button to paste full panel context into the host AI\'s input.',
        ],
      },
    ],
  },
]

export default function Changelog() {
  return (
    <MarketingLayout>
      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="w" style={{ maxWidth: 820 }}>
          <div className="eyebrow">Changelog</div>
          <h1 className="h1" style={{ fontSize: 'clamp(40px,6vw,64px)' }}>What&apos;s new in CrossAgent.</h1>
          <p className="lead">Every release, from the first @mention to today.</p>
          <div className="badge" style={{ marginTop: 24 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--muted)', display: 'inline-block' }} />
            v2.9.0 · Active development · Launched Oct 5, 2026
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0' }}>
        <div className="w" style={{ maxWidth: 820 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {entries.map((entry, idx) => (
              <div key={entry.version} style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 0 }}>
                <div style={{ paddingTop: 2, paddingRight: 40, paddingBottom: idx < entries.length - 1 ? 64 : 0 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 500, color: 'var(--text)', marginBottom: 4 }}>
                    {entry.version}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--dim)', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>{entry.date}</div>
                  <span style={{ display: 'inline-block', fontSize: 10, padding: '2px 8px', borderRadius: 4, fontFamily: 'var(--font-mono)', letterSpacing: '0.04em', background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
                    {entry.label}
                  </span>
                </div>

                <div style={{ paddingLeft: 40, paddingBottom: idx < entries.length - 1 ? 64 : 0, borderLeft: '1px solid var(--border)', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: -5, top: 6, width: 9, height: 9, borderRadius: '50%', background: idx === 0 ? 'var(--text)' : 'var(--border)', border: '2px solid var(--bg)' }} />
                  <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text)', margin: '0 0 20px', lineHeight: 1.5 }}>
                    {entry.summary}
                  </p>
                  {entry.groups.map(group => (
                    <div key={group.title} style={{ marginBottom: 24 }}>
                      <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--dim)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
                        {group.title}
                      </div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {group.items.map((item, i) => (
                          <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>
                            <span style={{ color: 'var(--dim)', flexShrink: 0, marginTop: 2 }}>–</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: 80, textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 500, marginBottom: 12, letterSpacing: '-0.02em' }}>Always improving.</div>
            <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 24 }}>
              v2.9.0 is live. Prompt injection scanner, npm SDK, admin dashboard, and Cognitive Firewall shipped Nov 19.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
              <a href={CWS_URL} className="btn btn-primary btn-sm">Install extension →</a>
              <a href="https://x.com/SangamTanmay" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">Follow updates ↗</a>
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  )
}
