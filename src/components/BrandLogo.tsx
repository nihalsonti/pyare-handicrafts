interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Custom monogram emblem: "P" inside a gold circle with "Pyare" in script across it.
 */
export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const dimensions =
    size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12';
  const ringBg = variant === 'dark' ? '#111111' : '#FAF7F0';
  const letterFill = variant === 'dark' ? '#FAF7F0' : '#111111';
  const scriptStroke = variant === 'dark' ? '#111111' : '#FAF7F0';

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${dimensions} shrink-0`}
      role="img"
      aria-label="Pyare Handicraft monogram logo"
    >
      <circle cx="50" cy="50" r="46" fill={ringBg} stroke="#D4AF37" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#D4AF37" strokeWidth="0.75" opacity="0.65" />

      {/* Classical serif P centered inside the circle */}
      <text
        x="50"
        y="69"
        textAnchor="middle"
        fill={letterFill}
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontWeight: 700,
          fontSize: '64px',
        }}
      >
        P
      </text>

      {/* "Pyare" in calligraphic script flowing across the P */}
      <text
        x="50"
        y="59"
        textAnchor="middle"
        fill="#D4AF37"
        stroke={scriptStroke}
        strokeWidth="3.2"
        paintOrder="stroke fill"
        strokeLinejoin="round"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: '25px',
          letterSpacing: '0.02em',
        }}
      >
        Pyare
      </text>
    </svg>
  );
}
