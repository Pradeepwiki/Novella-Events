'use client';

import { useState } from 'react';

export function PromptCard({ onReplay }: { onReplay: () => void }) {
  const [minimized, setMinimized] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(
        'A photography portfolio reel that breaks formation. Drag, wheel, or fling — thumbnails parade past and explode into compositions mid-stage.'
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-[999] flex flex-col">
      <div className="flex-1" />
      <div
        className="pointer-events-auto sticky bottom-5 ml-auto mr-5 w-fit"
        style={{ opacity: 1 }}
      >
        <div className="invert-theme prompt-card">
          <div
            className="prompt-card-body"
            aria-hidden={minimized ? 'true' : 'false'}
            style={{ display: minimized ? 'none' : 'block' }}
          >
            <div style={{ padding: '20px 24px 8px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 32,
                }}
              >
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>
                    Portfolio Photographer
                  </p>
                  <p
                    className="invert-muted"
                    style={{ marginTop: 2, fontSize: 12 }}
                  >
                    Exceptional
                  </p>
                </div>
                <button
                  className="invert-muted prompt-icon-btn"
                  aria-label="Minimize"
                  onClick={() => setMinimized(true)}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <line x1="3" y1="7" x2="11" y2="7" />
                  </svg>
                </button>
              </div>
              <div
                style={{
                  marginTop: 16,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <button className="invert-muted prompt-text-btn">More ↓</button>
                <button
                  className="invert-muted prompt-text-btn"
                  style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                  onClick={onReplay}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="1 4 1 10 7 10" />
                    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                  </svg>
                  Replay
                </button>
              </div>
            </div>
            <div className="invert-border-top prompt-actions">
              <button
                type="button"
                title="Copy Prompt"
                className="invert-accent prompt-copy"
                onClick={copyPrompt}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                {copied ? 'Copied' : 'Copy Prompt'}
              </button>
              <button
                disabled
                title="Save to my library"
                aria-label="Save to my library"
                className="prompt-save"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              </button>
            </div>
          </div>
          <button
            className="prompt-corner"
            aria-label="Open prompt actions"
            title="Open prompt actions"
            onClick={() => setMinimized(false)}
            style={{ pointerEvents: minimized ? 'auto' : 'none' }}
            aria-hidden={minimized ? 'false' : 'true'}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
