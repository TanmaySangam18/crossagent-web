import NavPill from './NavPill'
import Footer from './Footer'

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text)', minHeight: '100vh', overflowX: 'hidden' }}>
      <NavPill />
      {children}
      <Footer />
    </div>
  )
}
