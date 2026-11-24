interface SectionTransitionProps {
  /** Exact background color of the section immediately below */
  toColor: '#FFFFFF' | '#F4F7FB' | '#070F1F';
  /** Subtle architectural shape variant */
  variant?: 'curve-up' | 'curve-down' | 'tilt-right' | 'tilt-left';
  /** Optional delicate accent hairline stroke along the contour */
  strokeColor?: string;
}

const PATHS = {
  'curve-up': {
    fill: 'M0,36 C480,4 960,4 1440,36 L1440,48 L0,48 Z',
    stroke: 'M0,36 C480,4 960,4 1440,36',
  },
  'curve-down': {
    fill: 'M0,10 C480,44 960,44 1440,10 L1440,48 L0,48 Z',
    stroke: 'M0,10 C480,44 960,44 1440,10',
  },
  'tilt-right': {
    fill: 'M0,36 L1440,10 L1440,48 L0,48 Z',
    stroke: 'M0,36 L1440,10',
  },
  'tilt-left': {
    fill: 'M0,10 L1440,36 L1440,48 L0,48 Z',
    stroke: 'M0,10 L1440,36',
  },
};

export function SectionTransition({
  toColor,
  variant = 'curve-up',
  strokeColor = 'rgba(148, 163, 184, 0.22)',
}: SectionTransitionProps) {
  const geometry = PATHS[variant];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -mb-px w-full overflow-hidden leading-none"
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="block h-7 w-full sm:h-10"
      >
        <path d={geometry.fill} fill={toColor} />
        <path
          d={geometry.stroke}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
      </svg>
    </div>
  );
}
