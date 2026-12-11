interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap shrink-0 select-none ${compact ? 'gap-2' : 'gap-2.5'}`}>
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1" y="1" width="30" height="30" rx="4" fill="#FFD21F" stroke="#101418" strokeWidth="2" />
        <path
          d="M7 21V11H13.5C15.5 11 17 12.1 17 14C17 15.4 16.1 16.4 14.7 16.8L17.5 21H14.2L11.8 17.2H9.8V21H7ZM9.8 15H13C13.8 15 14.3 14.6 14.3 14C14.3 13.4 13.8 13 13 13H9.8V15Z"
          fill="#101418"
        />
        <path d="M19.5 11H25V13.5H22V14.8H24.6V17.2H22V18.5H25V21H19.5V11Z" fill="#101418" />
      </svg>
      <span
        className={`font-display font-bold tracking-wide text-[#101418] leading-none ${
          compact ? 'text-base' : 'text-lg sm:text-xl'
        }`}
      >
        SRSS{' '}
        <span className="text-[#8A6800]">
          {compact ? 'TRUCK INC' : 'TRUCK & TRAILER INC'}
        </span>
      </span>
    </span>
  );
}
