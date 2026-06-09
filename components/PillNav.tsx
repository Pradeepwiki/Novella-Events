'use client';

import { useEffect, useState } from 'react';
import { MotionLogo } from './MotionLogo';

type Theme = 'light' | 'dark' | 'system';

function applyTheme(theme: Theme) {
  let resolved = theme;
  if (theme === 'system') {
    resolved = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }
  document.documentElement.setAttribute('data-theme', resolved);
}

const radioBtn = (active: boolean): React.CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 28,
  height: 28,
  padding: 0,
  border: 0,
  borderRadius: 9999,
  cursor: 'pointer',
  transition:
    'background .2s var(--ease), color .2s var(--ease), box-shadow .2s var(--ease)',
  color: active ? 'var(--text)' : 'var(--text-muted)',
  background: active ? 'var(--bg)' : 'transparent',
  boxShadow: active ? 'inset 0 0 0 1px var(--line)' : 'none',
});

export function PillNav() {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = (localStorage.getItem('theme') as Theme) || 'light';
    setTheme(stored);
  }, []);

  const choose = (t: Theme) => {
    setTheme(t);
    localStorage.setItem('theme', t);
    applyTheme(t);
  };

  return (
    <nav className="motion-v2 v2-pillnav" aria-label="Primary">
      <a aria-label="Motion — home" className="v2-pillnav-logo" href="/">
        <MotionLogo width={24} />
      </a>
      <div className="v2-pillnav-links">
        <a className="v2-pillnav-link" href="/#gallery">
          Gallery
        </a>
        <a className="v2-pillnav-link" href="/pricing">
          Price
        </a>
      </div>
      <div
        role="radiogroup"
        aria-label="Theme"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 2,
          height: 36,
          padding: 4,
          borderRadius: 9999,
          background: 'var(--bg-subtle)',
          boxShadow: 'inset 0 0 0 1px var(--line)',
        }}
      >
        <button
          type="button"
          role="radio"
          aria-checked={mounted && theme === 'light'}
          aria-label="Light theme"
          title="Light theme"
          style={radioBtn(mounted && theme === 'light')}
          onClick={() => choose('light')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={mounted && theme === 'dark'}
          aria-label="Dark theme"
          title="Dark theme"
          style={radioBtn(mounted && theme === 'dark')}
          onClick={() => choose('dark')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20.2 14.1A8.3 8.3 0 0 1 9.9 3.8a8.3 8.3 0 1 0 10.3 10.3Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={mounted && theme === 'system'}
          aria-label="System theme"
          title="System theme"
          style={radioBtn(mounted && theme === 'system')}
          onClick={() => choose('system')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.6" />
            <path d="M12 3.8v16.4A8.2 8.2 0 0 0 12 3.8Z" fill="currentColor" />
          </svg>
        </button>
      </div>
      <span
        className="v2-pillnav-avatar animate-pulse"
        aria-hidden="true"
      />
    </nav>
  );
}
