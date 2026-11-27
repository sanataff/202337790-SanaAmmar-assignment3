/**
 * A sketched handshake — the "let's work together" moment.
 *
 * Drawn to match the reception desk in the hero: ink linework with a violet
 * accent, sitting straight on the page paper (no background panel) and
 * floating gently. Decorative only, so it is hidden from assistive technology.
 */
export default function CollaborationArt() {
  return (
    <svg
      className="collab-art"
      viewBox="130 176 300 274"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id="collab-wobble" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <g className="collab-art__grip">
        <g
          transform="translate(124 157) scale(13) rotate(-1.5 12 12)"
          filter="url(#collab-wobble)"
        >
          {/* Violet sleeve ends at the two wrists. */}
          <path
            d="M 20 3 L 22 3 L 22 14 L 20 14 Z M 2 3 L 4 3 L 4 14 L 2 14 Z"
            fill="var(--collab-accent)"
            stroke="none"
          />

          {/* Hands. */}
          <g
            fill="none"
            stroke="var(--collab-ink)"
            strokeWidth="0.36"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m11 17 2 2a1 1 0 1 0 3-3" />
            <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
            <path d="m21 3 1 11h-2" />
            <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
            <path d="M3 4h8" />
          </g>
        </g>
      </g>
    </svg>
  );
}
