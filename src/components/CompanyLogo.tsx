interface CompanyLogoProps {
  id: string;
  className?: string;
}

export default function CompanyLogo({ id, className = 'w-6 h-6' }: CompanyLogoProps) {
  switch (id) {
    case 'dessi-chaska':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path
            d="M16 4C16 4 23 10.5 23 17a7 7 0 1 1-14 0c0-4.2 3-8.5 7-13Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M16 12c0 0 3 3 3 6a3 3 0 1 1-6 0c0-2 1.4-4 3-6Z" fill="currentColor" />
        </svg>
      );
    case 'stepper-footwear':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path d="M5 20l9-9 5 4 8-7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 24h22" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="27" cy="8" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'layered-love':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <rect x="6" y="18" width="20" height="7" rx="2.5" stroke="currentColor" strokeWidth="2" />
          <rect x="9" y="11" width="14" height="7" rx="2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2" />
          <path
            d="M16 5.5c1-1.3 3-1.2 3.8.2.7 1.3-.3 2.9-3.8 4.8-3.5-1.9-4.5-3.5-3.8-4.8.8-1.4 2.8-1.5 3.8-.2Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'attendance-io':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path d="M6 11V8a2 2 0 0 1 2-2h3M21 6h3a2 2 0 0 1 2 2v3M26 21v3a2 2 0 0 1-2 2h-3M11 26H8a2 2 0 0 1-2-2v-3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="16" cy="16" r="5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" />
          <circle cx="16" cy="16" r="2" fill="currentColor" />
        </svg>
      );
    case 'nexacloud':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path
            d="M10 23h13a5 5 0 0 0 .8-9.94A7 7 0 0 0 10.3 11 5.5 5.5 0 0 0 10 23Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="2" fill="currentColor" />
        </svg>
      );
    case 'finpulse':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path d="M4 17h5l3.5-8 5 14 3.5-6h7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'urbankart':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path d="M7 11h18l-1.5 14h-15L7 11Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 11V9a4 4 0 0 1 8 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'aura-health':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <rect x="5" y="5" width="22" height="22" rx="7" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2" />
          <path d="M16 10v12M10 16h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'veloce-motors':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <circle cx="16" cy="16" r="10" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2" />
          <path d="M16 16l6-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'kinetix-labs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path d="M16 4l10 6v12l-10 6-10-6V10l10-6Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </svg>
      );
    case 'solace-living':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <path d="M5 15l11-9 11 9v11H5V15Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <rect x="13" y="18" width="6" height="8" rx="1" fill="currentColor" />
        </svg>
      );
    case 'pulsegrid':
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className}>
          <rect x="5" y="5" width="9" height="9" rx="2.5" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" />
          <rect x="18" y="5" width="9" height="9" rx="2.5" stroke="currentColor" strokeWidth="2" />
          <rect x="5" y="18" width="9" height="9" rx="2.5" stroke="currentColor" strokeWidth="2" />
          <rect x="18" y="18" width="9" height="9" rx="2.5" fill="currentColor" />
        </svg>
      );
  }
}
