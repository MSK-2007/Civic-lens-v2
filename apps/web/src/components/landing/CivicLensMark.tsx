export function CivicLensMark({
  size = 32,
  className = '',
  variant = 'indigo',
}: {
  size?: number;
  className?: string;
  variant?: 'indigo' | 'light';
}) {
  const isLight = variant === 'light';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        width="32"
        height="32"
        rx="9"
        fill={isLight ? '#FFFFFF' : 'url(#cl-mark-grad)'}
        fillOpacity={isLight ? '0.14' : '1'}
      />
      {isLight ? (
        <rect
          x="0.75"
          y="0.75"
          width="30.5"
          height="30.5"
          rx="8.25"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
      ) : null}
      {/* Civic lens aperture ring + location focus point */}
      <circle
        cx="16"
        cy="15.5"
        r="7.25"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeOpacity="0.95"
      />
      <path
        d="M16 11.4C13.95 11.4 12.3 13.02 12.3 15.02C12.3 17.55 16 20.6 16 20.6C16 20.6 19.7 17.55 19.7 15.02C19.7 13.02 18.05 11.4 16 11.4Z"
        fill="#FFFFFF"
      />
      <circle cx="16" cy="15" r="1.65" fill={isLight ? '#14172B' : '#5B45F5'} />
      {!isLight ? (
        <defs>
          <linearGradient
            id="cl-mark-grad"
            x1="0"
            y1="0"
            x2="32"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#5B45F5" />
            <stop offset="1" stopColor="#7C6BFF" />
          </linearGradient>
        </defs>
      ) : null}
    </svg>
  );
}

