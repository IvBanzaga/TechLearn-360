interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="10"
          fill={isDarkSurface ? '#132342' : '#0B162C'}
        />
        <ellipse
          cx="20"
          cy="20"
          rx="13"
          ry="7.5"
          transform="rotate(-24 20 20)"
          stroke="#06B6D4"
          strokeWidth="2.1"
        />
        <path
          d="M20 10.5L29 15.2L20 19.9L11 15.2L20 10.5Z"
          fill="#2563EB"
        />
        <path
          d="M14.5 17.8V23.2C14.5 24.9 17 26.5 20 26.5C23 26.5 25.5 24.9 25.5 23.2V17.8L20 20.7L14.5 17.8Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
        <circle cx="30.5" cy="14.5" r="2.1" fill="#22D3EE" />
      </svg>
      <span
        className={`font-display font-bold tracking-tight ${
          size === 'sm' ? 'text-base' : 'text-lg'
        } ${isDarkSurface ? 'text-white' : 'text-[#0B162C]'}`}
      >
        TechLearn <span className="text-[#06B6D4]">360</span>
      </span>
    </span>
  );
}
