'use client';

interface BarberPoleDividerProps {
  className?: string;
}

export const BarberPoleDivider = ({ className = '' }: BarberPoleDividerProps) => (
  <div
    aria-hidden
    className={`relative flex w-full items-center justify-center ${className}`}
    style={{
      paddingTop: 'clamp(3rem, 6vw, 6rem)',
      paddingBottom: 'clamp(3rem, 6vw, 6rem)',
    }}
  >
    {/* Gradient at z=-2 so the page-global scissors (z=-1) is visible
        traveling through the divider between Serviços and Trabalhos. */}
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'linear-gradient(to bottom, var(--color-servicos-bg) 0%, var(--color-trabalhos-bg) 100%)',
        zIndex: -2,
      }}
    />
    <div
      className="relative"
      style={{
        width: '100%',
        maxWidth: '120px',
        height: 'clamp(220px, 28vw, 320px)',
      }}
    >
      <svg
        viewBox="0 0 100 280"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        <title>Barber pole</title>
        <defs>
          {/* Native pattern — tiles infinitely, never has a gap. */}
          <pattern
            id="bpd-stripes"
            patternUnits="userSpaceOnUse"
            width="60"
            height="60"
            patternTransform="rotate(-25)"
          >
            <rect width="60" height="20" y="0" fill="#F0E9DD" />
            <rect width="60" height="20" y="20" fill="#A02530" />
            <rect width="60" height="20" y="40" fill="#1B3554" />
          </pattern>

          <linearGradient id="bpd-cylinder-shade" x1="0%" x2="100%" y1="50%" y2="50%">
            <stop offset="0%" stopColor="rgba(0,0,0,0.55)" />
            <stop offset="20%" stopColor="rgba(0,0,0,0.15)" />
            <stop offset="50%" stopColor="rgba(0,0,0,0)" />
            <stop offset="80%" stopColor="rgba(0,0,0,0.15)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.55)" />
          </linearGradient>

          <clipPath id="bpd-cylinder-clip">
            <rect x="20" y="40" width="60" height="200" rx="2" />
          </clipPath>
        </defs>

        {/* Top sphere ornament */}
        <circle cx="50" cy="14" r="8" fill="#F4EFE6" stroke="#1A1612" strokeWidth="0.5" />

        {/* Top cap */}
        <rect x="14" y="20" width="72" height="20" rx="3" fill="#1A1612" />
        <ellipse cx="50" cy="22" rx="36" ry="8" fill="#2A221A" />

        {/* Cylinder body — pattern fill clipped to cylinder shape */}
        <g clipPath="url(#bpd-cylinder-clip)">
          {/* Animating y on the rect that samples the pattern: stripes appear to scroll
              upward continuously. Height is 260 (clip is 200 tall) so the rect still covers
              the full clip when y travels from 40 down to -20. Pattern tiles infinitely. */}
          <rect x="20" y="40" width="60" height="260" fill="url(#bpd-stripes)" className="bpd-anim">
            <animate attributeName="y" from="40" to="-20" dur="2.4s" repeatCount="indefinite" />
          </rect>

          {/* Cylinder shading overlay */}
          <rect x="20" y="40" width="60" height="200" fill="url(#bpd-cylinder-shade)" />
        </g>

        {/* Glass reflection highlight */}
        <rect x="28" y="50" width="6" height="180" rx="3" fill="rgba(244,239,229,0.18)" />

        {/* Bottom cap */}
        <rect x="14" y="240" width="72" height="20" rx="3" fill="#1A1612" />
        <ellipse cx="50" cy="258" rx="36" ry="8" fill="#0E0A07" />
      </svg>
    </div>

    <style>{`
      @media (prefers-reduced-motion: reduce) {
        .bpd-anim animate {
          display: none;
        }
      }
    `}</style>
  </div>
);
