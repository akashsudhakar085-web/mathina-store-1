interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  const isLight = variant === 'light';
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <span
        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
          isLight ? 'bg-[#C8F169] text-[#103B2B]' : 'bg-[#103B2B] text-[#C8F169]'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none">
          {/* Woven grocery basket outline */}
          <path
            d="M4.5 10.5H19.5L18 18.2C17.85 18.95 17.2 19.5 16.43 19.5H7.57C6.8 19.5 6.15 18.95 6 18.2L4.5 10.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Handle / fresh leaf arc */}
          <path
            d="M8 10.5V8.6C8 6.61 9.79 5 12 5C14.21 5 16 6.61 16 8.6V10.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Minimal botanical leaf accent inside basket */}
          <path
            d="M9.6 14.4C10.9 13.1 13.1 13.1 14.4 14.4C13.1 15.7 10.9 15.7 9.6 14.4Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span
        className={`font-display text-[17px] font-semibold tracking-[-0.02em] ${
          isLight ? 'text-[#F8FAF7]' : 'text-[#103B2B]'
        }`}
      >
        MATHINA STORE
      </span>
    </span>
  );
}
