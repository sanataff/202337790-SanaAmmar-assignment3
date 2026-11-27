import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/**
 * A small hand-drawn book that sits beside the Reading headline and opens
 * from its spine as the section scrolls into view. The movement is tied
 * directly to scroll position, so it closes again on the way back up.
 *
 * Decorative only — hidden from assistive technology.
 */
export default function ReadingArt() {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const element = wrapperRef.current;
    if (!element) return;

    let frame = 0;
    let previous = -1;

    const measure = () => {
      frame = 0;
      const { top } = element.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const start = viewport * 0.98;
      const end = viewport * 0.62;
      const next = Math.round(clamp01((start - top) / (start - end)) * 100) / 100;

      if (next !== previous) {
        previous = next;
        setOpen(next);
      }
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  // The spread widens from a closed spine to a full open book. The page
  // lines only appear once the pages have separated.
  const progress = reducedMotion ? 1 : open;
  const spread = 0.3 + 0.7 * progress;
  const pageInk = clamp01((progress - 0.25) / 0.6);
  const shift = 80 * (1 - spread);

  return (
    <span ref={wrapperRef} className="reading-art" aria-hidden="true">
      <svg viewBox="6 16 148 84" role="presentation" focusable="false">
        <defs>
          <filter id="reading-art-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.05"
              numOctaves="2"
              seed="11"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.1"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <g filter="url(#reading-art-wobble)">
          <g transform="rotate(-2 80 64)">
            {/* Bookmark ribbon, tucked into the spine. */}
            <path
              d="M 76 33 L 76 23 L 79 26.4 L 82 23 L 82 33 Z"
              fill="var(--reading-accent)"
              stroke="var(--reading-ink)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Left half: cover, page, then a few manuscript lines. */}
            <g transform={`translate(${shift} 0) scale(${spread} 1)`}>
              <path
                d="M 79 33 C 62 26.5 34 26.5 16 34 Q 13 35 13 38 L 13 88 Q 13 92 17 91 C 34 83.5 62 83.5 79 90 Z"
                fill="var(--reading-surface)"
                stroke="var(--reading-ink)"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M 79 37 C 63 31.5 37 31.5 20 38 Q 17 39 17 42 L 17 84 Q 17 87.5 20 86.8 C 37 79.5 63 79.5 79 85.8 Z"
                fill="var(--reading-paper)"
                stroke="var(--reading-ink)"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <g
                fill="none"
                stroke="var(--reading-ink)"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity={0.34 * pageInk}
              >
                <path d="M 30 49 C 43 45 57 45 68 49" />
                <path d="M 30 58 C 43 54 57 54 68 58" />
                <path d="M 30 67 C 41 64 52 64 62 67" />
              </g>
            </g>

            {/* Right half, mirrored across the spine. */}
            <g transform={`translate(${shift} 0) scale(${spread} 1)`}>
              <path
                d="M 81 33 C 98 26.5 126 26.5 144 34 Q 147 35 147 38 L 147 88 Q 147 92 143 91 C 126 83.5 98 83.5 81 90 Z"
                fill="var(--reading-surface)"
                stroke="var(--reading-ink)"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M 81 37 C 97 31.5 123 31.5 140 38 Q 143 39 143 42 L 143 84 Q 143 87.5 140 86.8 C 123 79.5 97 79.5 81 85.8 Z"
                fill="var(--reading-paper)"
                stroke="var(--reading-ink)"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <g
                fill="none"
                stroke="var(--reading-ink)"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity={0.34 * pageInk}
              >
                <path d="M 130 49 C 117 45 103 45 92 49" />
                <path d="M 130 58 C 117 54 103 54 92 58" />
                <path d="M 130 67 C 119 64 108 64 98 67" />
              </g>
            </g>

            {/* The fold at the centre. */}
            <path
              d="M 80 34.5 L 80 89.5"
              stroke="var(--reading-ink)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </span>
  );
}
