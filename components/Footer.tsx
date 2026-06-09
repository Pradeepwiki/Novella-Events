import { MotionLogo } from './MotionLogo';

const linkStyle: React.CSSProperties = {
  fontSize: 14,
  transition: 'color .2s var(--ease)',
};

function XIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer
      className="motion-v2"
      style={{
        borderTop: '1px solid var(--line)',
        background: 'var(--bg)',
        color: 'var(--text)',
        paddingTop: 96,
        paddingBottom: 120,
      }}
    >
      <div className="v2-container">
        <div className="v2-footer-grid">
          <div>
            <a aria-label="Motion — home" style={{ display: 'inline-flex', alignItems: 'center' }} href="/">
              <span className="v2-logo-dark" style={{ display: 'inline-flex', color: 'var(--text)' }}>
                <MotionLogo width={26} />
              </span>
            </a>
            <p className="v2-muted" style={{ marginTop: 16, fontSize: 14, maxWidth: 320, lineHeight: 1.6 }}>
              Premium interactive web sections — physics-based, cursor-responsive, and impossible to replicate.
            </p>
            <p className="v2-faint" style={{ marginTop: 28, fontSize: 13 }}>
              Built by
            </p>
            <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: '8px 20px' }}>
              <a href="https://x.com/BardhylBytyqi" target="_blank" rel="noopener noreferrer" className="v2-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, ...linkStyle }}>
                <XIcon />@BardhylBytyqi
              </a>
              <a href="https://x.com/NuhiAdemaj" target="_blank" rel="noopener noreferrer" className="v2-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, ...linkStyle }}>
                <XIcon />@NuhiAdemaj
              </a>
            </div>
          </div>

          <div>
            <p className="v2-eyebrow">Product</p>
            <ul style={{ listStyle: 'none', margin: '20px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <li><a className="v2-muted" style={linkStyle} href="/#gallery">Gallery</a></li>
              <li><a className="v2-muted" style={linkStyle} href="/pricing">Pricing</a></li>
              <li><a className="v2-muted" style={linkStyle} href="/auth">Sign in</a></li>
            </ul>
          </div>

          <div>
            <p className="v2-eyebrow">Categories</p>
            <ul style={{ listStyle: 'none', margin: '20px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <li><a className="v2-muted" style={linkStyle} href="/?cat=portfolio#gallery">Portfolio</a></li>
              <li><a className="v2-muted" style={linkStyle} href="/?cat=hero#gallery">Hero</a></li>
              <li><a className="v2-muted" style={linkStyle} href="/?cat=product-showcase#gallery">Product Showcase</a></li>
              <li><a className="v2-muted" style={linkStyle} href="/?cat=interactive#gallery">Interactive</a></li>
              <li><a className="v2-muted" style={linkStyle} href="/?cat=ecommerce#gallery">Ecommerce</a></li>
            </ul>
          </div>

          <div>
            <p className="v2-eyebrow">Company</p>
            <ul style={{ listStyle: 'none', margin: '20px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <li><a className="v2-muted" style={linkStyle} href="/terms">Terms of Service</a></li>
              <li><a className="v2-muted" style={linkStyle} href="/privacy">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <div style={{ background: 'var(--bg-subtle)', borderRadius: 'var(--radius-card)', padding: 24 }}>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--text)', margin: 0 }}>
                Subscribe and get access to every section in the gallery — and every one we ship next.
              </p>
              <a className="v2-btn v2-btn--primary" style={{ marginTop: 18, width: '100%', padding: '11px 18px', fontSize: 14 }} href="/pricing">
                Get all from $9/mo
              </a>
              <p className="v2-faint" style={{ marginTop: 12, fontSize: 13, textAlign: 'center' }}>
                Cancel anytime. Secure checkout via Stripe.
              </p>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 80,
            paddingTop: 32,
            borderTop: '1px solid var(--line)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px 24px',
          }}
        >
          <div>
            <p className="v2-faint" style={{ fontSize: 13, margin: 0 }}>© 2026 Motion. All rights reserved.</p>
            <p className="v2-faint" style={{ marginTop: 4, fontSize: 13 }}>Crafted with physics, not templates.</p>
          </div>
          <div role="img" aria-label="Accepted payment methods: Apple Pay, Google Pay, Visa, Mastercard" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="v2-muted v2-faint" style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 12, letterSpacing: '0.04em' }}>
              Apple Pay · Google Pay · Visa · Mastercard
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
