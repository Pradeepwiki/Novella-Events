'use client';

import { useEffect, useRef } from 'react';

const CDN = 'https://pub-dc2abe5caae44240a6d1913566a75e0f.r2.dev';

type Item = {
  href: string;
  name: string;
  video: string;
  poster: string;
  desc: string;
  delay?: number;
};

const ITEMS: Item[] = [
  {
    href: '/gallery/revolver',
    name: 'Revolver',
    video: `${CDN}/videos/revolver.webm`,
    poster: `${CDN}/thumbnails/revolver.jpg`,
    desc: 'Six two-sided premium debit cards ride an invisible, tilted 3D wheel — and somersault as they travel.',
  },
  {
    href: '/gallery/riffle',
    name: 'Riffle',
    video: `${CDN}/videos/riffle.mp4`,
    poster: `${CDN}/thumbnails/riffle.png`,
    desc: 'A scroll-choreographed 3D card deck. Twenty-two square cover-art cards morph continuously through six formations.',
    delay: 70,
  },
  {
    href: '/gallery/console',
    name: 'Console',
    video: `${CDN}/videos/console.mp4`,
    poster: `${CDN}/thumbnails/console.jpg`,
    desc: 'A vintage 1990s beige computer hero with a chunky CRT monitor and a chiclet keyboard wired to your keystrokes.',
    delay: 140,
  },
  {
    href: '/gallery/aurora',
    name: 'Aurora',
    video: `${CDN}/videos/aurora.mp4`,
    poster: `${CDN}/thumbnails/aurora.jpg`,
    desc: 'A single flowing silk-ribbon mesh — one draw call, no textures — twisting and curling across the viewport on the GPU.',
  },
];

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.setAttribute('data-inview', 'true');
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Card({ item }: { item: Item }) {
  const ref = useInView<HTMLLIElement>();
  return (
    <li
      className="v2-reveal"
      data-inview="false"
      ref={ref}
      style={item.delay ? { transitionDelay: `${item.delay}ms` } : undefined}
    >
      <a className="v2-card" href={item.href}>
        <div className="v2-card-frame">
          <span className="v2-new-badge">New</span>
          <div className="v2-card-media">
            <video
              src={item.video}
              poster={item.poster}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
          </div>
        </div>
        <div className="v2-card-meta">
          <div className="v2-card-titles">
            <span className="v2-card-name">{item.name}</span>
            <span className="v2-card-cat">{item.desc}</span>
          </div>
        </div>
      </a>
    </li>
  );
}

export function MoreSections() {
  return (
    <section
      id="more-sections"
      className="motion-v2 v2-section--tight"
      style={{ borderTop: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--text)' }}
    >
      <div className="v2-container">
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div>
            <p className="v2-eyebrow">More sections</p>
            <h2 className="v2-h2" style={{ marginTop: 16 }}>
              Explore the collection
            </h2>
          </div>
          <a
            className="v2-btn v2-btn--ghost"
            style={{ padding: '10px 20px', fontSize: 13, flexShrink: 0 }}
            href="/"
          >
            Show all →
          </a>
        </div>
        <ul className="v2-grid" style={{ listStyle: 'none', margin: '64px 0 0', padding: 0 }}>
          {ITEMS.map((it) => (
            <Card key={it.name} item={it} />
          ))}
        </ul>
      </div>
    </section>
  );
}
