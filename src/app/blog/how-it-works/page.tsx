import Link from 'next/link'

const BG = '#ffffff'
const TEXT = '#0a0a0a'
const MUTED = '#666666'
const SUBTLE = '#444444'
const BORDER = '#e5e5e5'
const ACCENT = '#2563eb'
const MONO = '"SF Mono", "Fira Code", ui-monospace, monospace'
const SANS = '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Helvetica, Arial, sans-serif'
const CWS_URL = '/install'

function PostNav() {
  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: BG, borderBottom: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: TEXT, fontFamily: MONO, fontSize: 15, fontWeight: 500 }}>
          <span style={{ color: ACCENT, fontSize: 16 }}>◈</span>
          crossagent.si
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Link href="/blog" style={{ color: SUBTLE, textDecoration: 'none', fontSize: 14 }}>← Blog</Link>
          <a href={CWS_URL} target="_blank" rel="noreferrer"
            style={{ background: TEXT, color: BG, padding: '8px 16px', borderRadius: 7, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
            Add to Chrome
          </a>
        </div>
      </div>
    </nav>
  )
}

function CodeBlock({ children }: { children: string }) {
  return (
    <div style={{ margin: '28px 0', padding: '20px 24px', background: '#0a0a0a', borderRadius: 10, overflow: 'auto' }}>
      <pre style={{ fontFamily: MONO, fontSize: 13, color: '#e4e4e7', lineHeight: 1.7, margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
        {children}
      </pre>
    </div>
  )
}

export default function HowItWorksPost() {
  return (
    <div style={{ minHeight: '100vh', background: BG, fontFamily: SANS, color: TEXT }}>
      <PostNav />
      <article style={{ maxWidth: 680, margin: '0 auto', padding: '72px 32px 120px' }}>

        <div style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, fontWeight: 600, fontFamily: MONO, background: '#dcfce7', color: '#15803d' }}>Engineering</span>
            <span style={{ fontSize: 12, color: MUTED, fontFamily: MONO }}>October 3, 2026 · 6 min read</span>
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.15, margin: '0 0 20px', color: TEXT }}>
            How @mention routing works: the technical story
          </h1>
          <p style={{ fontSize: 19, color: MUTED, lineHeight: 1.65, margin: 0 }}>
            When you type @claude inside ChatGPT and press Enter, a lot happens in under 300 milliseconds. Here is the exact sequence — every DOM selector, every Chrome API call, every polling loop — because I think you should be able to audit what a browser extension does to your data.
          </p>
        </div>

        <div style={{ height: 1, background: BORDER, margin: '0 0 48px' }} />

        <div style={{ fontSize: 17, lineHeight: 1.8, color: SUBTLE }}>

          <p>
            The first thing I decided when building Crossagent was that I would not proxy anything. No server in the middle that intercepts your HTTPS connection and re-sends your message. No API key that routes your words through my backend. The extension would talk to the AI&apos;s own DOM — the same way you do when you type.
          </p>
          <p>
            This decision shaped everything about the architecture.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            Step 1: Intercepting the @mention
          </h2>
          <p>
            Every content script on every supported AI tab attaches a <code style={{ fontFamily: MONO, fontSize: 15, background: '#f4f4f5', padding: '1px 6px', borderRadius: 4 }}>keydown</code> listener at the window capture phase — <em>before</em> the host application&apos;s own listeners fire. When you press Enter, this runs first:
          </p>

          <CodeBlock>{`window.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.shiftKey) return;
  const text = getInputText(); // reads the active contenteditable
  const mention = parseMention(text); // looks for @claude, @all, etc.
  if (!mention) return;
  e.stopImmediatePropagation(); // prevents ChatGPT from seeing the Enter
  e.preventDefault();
  handleMention(mention);
}, true); // capture phase`}</CodeBlock>

          <p>
            The <code style={{ fontFamily: MONO, fontSize: 15, background: '#f4f4f5', padding: '1px 6px', borderRadius: 4 }}>true</code> at the end is the important part. Capture phase means our listener runs before React&apos;s synthetic event system. ChatGPT never sees the Enter key.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            Step 2: Finding the target tab
          </h2>
          <p>
            <code style={{ fontFamily: MONO, fontSize: 15, background: '#f4f4f5', padding: '1px 6px', borderRadius: 4 }}>handleMention</code> sends a message to the background service worker — the persistent script that can access Chrome APIs:
          </p>

          <CodeBlock>{`// content.js → background.js
chrome.runtime.sendMessage({
  type: 'RELAY_NATIVE',
  target: 'claude',
  message: userMessage,
  conversationUrl: null // background will look it up
});

// background.js
chrome.runtime.onMessage.addListener(async (msg) => {
  if (msg.type !== 'RELAY_NATIVE') return;

  const tabs = await chrome.tabs.query({ url: 'https://claude.ai/*' });
  const tab = tabs[0];

  if (!tab) {
    // open claude.ai in background, wait for load
    const newTab = await chrome.tabs.create({ url: 'https://claude.ai/new', active: false });
    await waitForTab(newTab.id);
  }

  // restore last conversation URL if we have one
  const saved = await chrome.storage.local.get('claude_conversation_url');
  if (saved.claude_conversation_url) {
    await chrome.tabs.update(tab.id, { url: saved.claude_conversation_url });
    await waitForTab(tab.id);
  }

  chrome.tabs.sendMessage(tab.id, { type: 'INJECT', message: msg.message });
});`}</CodeBlock>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            Step 3: Injecting the message
          </h2>
          <p>
            This was the hardest part. Every AI platform uses a different input system — Claude uses ProseMirror, ChatGPT uses Lexical, Gemini uses a raw contenteditable. Getting text into all of them reliably required a cascade of methods:
          </p>

          <CodeBlock>{`async function injectMessage(text) {
  const input = findInput(); // aria-label, role, data-testid cascade

  input.focus();

  // Primary: execCommand (works across ProseMirror + Lexical + contenteditable)
  document.execCommand('selectAll');
  document.execCommand('insertText', false, text);

  // Fallback: direct textContent + InputEvent
  if (input.textContent !== text) {
    input.textContent = text;
    input.dispatchEvent(new InputEvent('input', { bubbles: true, data: text }));
  }

  // Move cursor to end (required for some frameworks)
  const range = document.createRange();
  range.selectNodeContents(input);
  range.collapse(false);
  window.getSelection().removeAllRanges();
  window.getSelection().addRange(range);

  // Click send
  const btn = findSendButton(); // aria-label → data-testid → proximity heuristic
  btn.click();
}`}</CodeBlock>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            Step 4: Waiting for the response
          </h2>
          <p>
            The AI streams its response. We can&apos;t read it until it&apos;s done — otherwise we&apos;d capture a half-sentence. The solution is a stability check: poll the response element every 200ms, and only resolve when the text hasn&apos;t changed for ~1 second:
          </p>

          <CodeBlock>{`function waitForResponse() {
  return new Promise((resolve) => {
    let lastText = '';
    let stableCount = 0;

    const observer = new MutationObserver(() => {
      const el = document.querySelector('[data-testid="assistant-message"]:last-child');
      if (!el) return;

      const text = el.textContent;
      if (text === lastText) {
        stableCount++;
        if (stableCount >= 5) { // stable for 1 second (5 × 200ms)
          observer.disconnect();
          resolve(text);
        }
      } else {
        lastText = text;
        stableCount = 0;
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
  });
}`}</CodeBlock>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            Step 5: Rendering in the panel
          </h2>
          <p>
            The response travels back through the message chain: Claude tab → background → ChatGPT tab → panel. The panel renders it with a &ldquo;native claude&rdquo; label so you always know what happened:
          </p>

          <CodeBlock>{`// Response flows back
chrome.runtime.sendMessage({
  type: 'RESPONSE',
  agent: 'claude',
  text: responseText,
  routing: 'native' // vs 'api' for the relay fallback
});

// Panel receives and renders
panel.addMessage({
  role: 'assistant',
  agent: 'claude',
  text: responseText,
  routing: 'native',
  timestamp: Date.now()
});`}</CodeBlock>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            @all is just this, seven times at once
          </h2>
          <p>
            When you type <code style={{ fontFamily: MONO, fontSize: 15, background: '#f4f4f5', padding: '1px 6px', borderRadius: 4 }}>@all</code>, the same flow runs for all seven platforms in parallel:
          </p>

          <CodeBlock>{`const agents = ['claude', 'chatgpt', 'gemini', 'perplexity', 'grok', 'mistral', 'copilot'];

const results = await Promise.allSettled(
  agents.map(agent => routeNative(agent, message))
);

// Synthesize: send all responses to Claude natively
const synthesis = results
  .filter(r => r.status === 'fulfilled')
  .map(r => \`[\${r.value.agent}]: \${r.value.text}\`)
  .join('\\n\\n');

const summary = await routeNative('claude',
  \`Synthesize these 7 AI responses to: "\${message}"\\n\\n\${synthesis}\`
);`}</CodeBlock>

          <p>
            The whole thing — seven parallel native routing calls plus synthesis — usually completes in 15-40 seconds, bounded entirely by the slowest AI&apos;s streaming time. Crossagent&apos;s own overhead is under 300ms.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: TEXT, margin: '48px 0 16px', letterSpacing: '-0.02em' }}>
            What never happens
          </h2>
          <p>
            At no point in this flow does a message leave your browser on the native path. There is no network call to my backend. There is no API key lookup. There is no token counter. The only network traffic is the normal HTTPS connection from your browser to Claude&apos;s servers — the same connection that would have happened if you&apos;d typed it yourself.
          </p>
          <p>
            You can verify this: open Chrome DevTools → Network → filter by XHR. Type <code style={{ fontFamily: MONO, fontSize: 15, background: '#f4f4f5', padding: '1px 6px', borderRadius: 4 }}>@claude test</code> in ChatGPT. You&apos;ll see a request to <code style={{ fontFamily: MONO, fontSize: 15, background: '#f4f4f5', padding: '1px 6px', borderRadius: 4 }}>claude.ai</code>. No request to <code style={{ fontFamily: MONO, fontSize: 15, background: '#f4f4f5', padding: '1px 6px', borderRadius: 4 }}>railway.app</code>.
          </p>
          <p>
            That&apos;s the whole architecture. I think it&apos;s the right way to build this.
          </p>

          <div style={{ marginTop: 64, paddingTop: 32, borderTop: `1px solid ${BORDER}` }}>
            <p style={{ fontSize: 14, color: MUTED, margin: '0 0 4px' }}>Written by</p>
            <p style={{ fontSize: 16, fontWeight: 600, color: TEXT, margin: '0 0 4px' }}>Tanmay Sangam</p>
            <p style={{ fontSize: 14, color: MUTED, margin: 0 }}>Builder, Crossagent &nbsp;·&nbsp; Northeastern University &nbsp;·&nbsp; Boston</p>
          </div>
        </div>

        <div style={{ marginTop: 64, padding: '36px', background: '#fafafa', border: `1px solid ${BORDER}`, borderRadius: 14, textAlign: 'center' }}>
          <p style={{ fontSize: 18, fontWeight: 600, color: TEXT, margin: '0 0 8px' }}>See the source.</p>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 20px' }}>The extension is MIT licensed. Every selector, every observer, every routing decision is auditable.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>
            <a href="https://x.com/crossagentsi" target="_blank" rel="noreferrer"
              style={{ border: `1px solid ${BORDER}`, color: SUBTLE, padding: '11px 20px', borderRadius: 8, fontSize: 14, textDecoration: 'none' }}>
              Follow on X ↗
            </a>
            <a href={CWS_URL} target="_blank" rel="noreferrer"
              style={{ background: TEXT, color: BG, padding: '11px 20px', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
              Add to Chrome — free →
            </a>
          </div>
        </div>

        <div style={{ marginTop: 32 }}>
          <Link href="/blog/why-native" style={{ textDecoration: 'none' }}>
            <div style={{ padding: '24px 28px', border: `1px solid ${BORDER}`, borderRadius: 12, background: BG }}>
              <p style={{ fontSize: 11, fontFamily: MONO, color: MUTED, margin: '0 0 8px' }}>NEXT POST</p>
              <p style={{ fontSize: 16, fontWeight: 600, color: TEXT, margin: 0 }}>Why we route natively — and what it means for your data →</p>
            </div>
          </Link>
        </div>
      </article>
    </div>
  )
}
