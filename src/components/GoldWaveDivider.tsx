interface GoldWaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
}

export function GoldWaveDivider({
  topColor = '#111111',
  bottomColor = '#FAF7F0',
  flip = false,
}: GoldWaveDividerProps) {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block w-full h-10 sm:h-14 md:h-16 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,28 C280,68 560,2 860,34 C1100,58 1290,18 1440,30 L1440,72 L0,72 Z"
          fill={bottomColor}
        />
        <path
          d="M0,28 C280,68 560,2 860,34 C1100,58 1290,18 1440,30"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}
