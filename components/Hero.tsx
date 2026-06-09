'use client';

import { useRef } from 'react';
import { PhotographerReel, type ReelHandle } from './PhotographerReel';
import { PromptCard } from './PromptCard';

function Chars({ text }: { text: string }) {
  let n = 0;
  return (
    <>
      {text.split('').map((ch, idx) => {
        const delay = n * 0.035;
        n += 1;
        return (
          <span
            key={idx}
            data-char="true"
            className="hero-char"
            style={{ animationDelay: `${delay}s` }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        );
      })}
    </>
  );
}

function Star() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1z" />
    </svg>
  );
}

export function Hero() {
  const reelRef = useRef<ReelHandle>(null);

  return (
    <section className="hero">
      {/* masked technical grid backdrop */}
      <div className="hero-grid" aria-hidden="true" />

      {/* the interactive reel fills the stage */}
      <PhotographerReel ref={reelRef} />

      {/* bottom-left text overlay */}
      <div className="hero-copy">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-line" />
          Selected work · 2014 — 2026
        </div>
        <h1 className="hero-headline">
          <span className="hero-line">
            <Chars text="Every frame," />
          </span>
          <span className="hero-line">
            <Chars text="every story." />
          </span>
        </h1>
        <p className="hero-sub">
          Twelve years of editorial, fashion, and brand photography — one
          infinite reel. Hover to feel it; click to see it full.
        </p>
        <div className="hero-cta">
          <button type="button" className="hero-btn-primary">
            Book a session
            <span className="hero-arrow">→</span>
          </button>
          <button type="button" className="hero-btn-text">
            View archive
          </button>
        </div>
        <div className="hero-stats">
          <span className="hero-rating">
            <Star />
            <Star />
            <Star />
            <Star />
            <Star />
            <span className="hero-rating-num">4.9</span>
          </span>
          <span className="hero-divider" />
          <span>
            <span className="hero-strong">240+</span> commissioned shoots
          </span>
          <span className="hero-divider hero-divider-sm" />
          <span className="hero-featured-line">Featured in Vogue · WIRED · Apple</span>
        </div>
      </div>

      <PromptCard onReplay={() => reelRef.current?.replay()} />
    </section>
  );
}
