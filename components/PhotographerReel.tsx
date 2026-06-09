'use client';

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { PHOTOS, CLUSTER, REF_W, REF_H, pathAt } from './reel-data';

export type ReelHandle = { replay: () => void };

const N_THUMB = 90; // tiny parade thumbnails (dense ribbon, matches the original)

export const PhotographerReel = forwardRef<ReelHandle>(function PhotographerReel(
  _props,
  ref
) {
  const stageRef = useRef<HTMLDivElement>(null);
  const thumbEls = useRef<(HTMLButtonElement | null)[]>([]);
  const clusterEls = useRef<(HTMLButtonElement | null)[]>([]);
  const [expanded, setExpanded] = useState<{ photo: number } | null>(null);

  // animation state
  const parade = useRef(0); // 0..1 parade offset along the path
  const vel = useRef(0); // fling velocity (parade units/s)
  const dragging = useRef(false);
  const dragX = useRef(0);
  const dragStart = useRef(0);
  const lastX = useRef(0);
  const lastT = useRef(0);
  const hovering = useRef(false);
  const mouse = useRef({ x: 0, y: 0 }); // -1..1 parallax
  const reduced = useRef(false);

  const replay = useCallback(() => {
    parade.current = 0;
    vel.current = 0;
    setExpanded(null);
  }, []);
  useImperativeHandle(ref, () => ({ replay }), [replay]);

  useEffect(() => {
    reduced.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let raf = 0;
    let prev = performance.now();
    let t = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      t += dt;
      const stage = stageRef.current;
      if (stage) {
        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const S = W / REF_W;
        const offY = (H - REF_H * S) / 2;
        const open = expanded !== null;

        // advance parade
        if (!open) {
          if (dragging.current) {
            // driven by pointer in onPointerMove
          } else if (Math.abs(vel.current) > 0.0002) {
            parade.current += vel.current * dt;
            vel.current *= Math.pow(0.02, dt); // damped, zero bounce
          } else if (!hovering.current && !reduced.current) {
            parade.current += dt * 0.012; // patient auto-advance L->R
          }
        }
        parade.current = ((parade.current % 1) + 1) % 1;

        // ---- tiny parade thumbnails ----
        for (let i = 0; i < N_THUMB; i++) {
          const el = thumbEls.current[i];
          if (!el) continue;
          const tt = (i / N_THUMB + parade.current) % 1;
          const p = pathAt(tt);
          const x = p.x * S;
          const y = p.y * S + offY;
          const w = 48 * S;
          const h = 64 * S;
          // fade in/out near the path ends
          const edge = Math.min(tt, 1 - tt);
          const op = open ? 0.25 : Math.min(1, edge / 0.06);
          el.style.width = `${w}px`;
          el.style.height = `${h}px`;
          el.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0)`;
          el.style.opacity = String(op * 0.9);
          el.style.zIndex = String(10 + Math.round(tt * 20));
        }

        // ---- central cluster (broken formation) ----
        const px = mouse.current.x;
        const py = mouse.current.y;
        for (let i = 0; i < CLUSTER.length; i++) {
          const el = clusterEls.current[i];
          if (!el) continue;
          const c = CLUSTER[i];
          const cx = (c.x + c.w / 2) * S;
          const cy = (c.y + c.h / 2) * S + offY;
          const w = c.w * S;
          const h = c.h * S;
          // gentle idle float + depth-scaled cursor parallax
          const depth = 0.4 + (c.w / 212) * 0.8;
          const bob = Math.sin(t * 0.6 + i * 1.7) * 6 * S;
          const driftX = px * 16 * depth;
          const driftY = py * 12 * depth + bob;
          const tilt = px * 5 * depth;
          el.style.width = `${w}px`;
          el.style.height = `${h}px`;
          el.style.transform =
            `translate3d(${cx - w / 2 + driftX}px, ${cy - h / 2 + driftY}px, 0)` +
            ` rotateY(${tilt}deg) rotateX(${-py * 4 * depth}deg)`;
          el.style.opacity = open ? '0.15' : '1';
          el.style.zIndex = String(40 + Math.round(c.w));
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [expanded]);

  // wheel scrub
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      if (expanded) return;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(d) < 1) return;
      e.preventDefault();
      parade.current += d * 0.00012;
      vel.current = 0;
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [expanded]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (expanded) return;
    dragging.current = true;
    vel.current = 0;
    dragX.current = e.clientX;
    dragStart.current = parade.current;
    lastX.current = e.clientX;
    lastT.current = performance.now();
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const stage = stageRef.current;
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    mouse.current = {
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    };
    if (!dragging.current) return;
    const dx = e.clientX - dragX.current;
    parade.current = dragStart.current + dx / r.width;
    const now = performance.now();
    const dtt = Math.max(8, now - lastT.current);
    vel.current = ((e.clientX - lastX.current) / r.width / (dtt / 1000)) * 1;
    lastX.current = e.clientX;
    lastT.current = now;
  };
  const endDrag = () => {
    if (!dragging.current) return;
    dragging.current = false;
    vel.current = Math.max(-2, Math.min(2, vel.current)); // clamp fling
  };

  return (
    <div
      ref={stageRef}
      className="reel-stage"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={() => {
        endDrag();
        hovering.current = false;
        mouse.current = { x: 0, y: 0 };
      }}
      onPointerEnter={() => (hovering.current = true)}
      role="group"
      aria-label="Photography portfolio reel"
    >
      {/* tiny parade thumbnails */}
      {Array.from({ length: N_THUMB }).map((_, i) => (
        <button
          key={`t${i}`}
          ref={(el) => {
            thumbEls.current[i] = el;
          }}
          className="reel-thumb"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setExpanded({ photo: i % PHOTOS.length })}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PHOTOS[i % PHOTOS.length]} alt="" draggable={false} loading="lazy" />
          <span className="reel-sheen" />
        </button>
      ))}

      {/* central cluster — broken formation */}
      {CLUSTER.map((c, i) => (
        <button
          key={`c${i}`}
          ref={(el) => {
            clusterEls.current[i] = el;
          }}
          className="reel-clip"
          aria-label="Open photograph"
          onClick={() => setExpanded({ photo: c.photo % PHOTOS.length })}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PHOTOS[c.photo % PHOTOS.length]} alt="" draggable={false} loading="lazy" />
          <span className="reel-sheen" />
        </button>
      ))}

      {/* expanded composition */}
      {expanded && (
        <div className="reel-modal" onClick={() => setExpanded(null)}>
          <div className="reel-modal-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PHOTOS[expanded.photo].replace('w=420&h=560', 'w=900&h=1200')}
              alt=""
              draggable={false}
            />
          </div>
        </div>
      )}
    </div>
  );
});
