interface TechLogoProps {
  name: string;
  className?: string;
}

export default function TechLogo({ name, className = 'w-4 h-4' }: TechLogoProps) {
  switch (name) {
    case 'React':
    case 'React Native':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-sky-500`}>
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.6" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-slate-900`}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 16V8l7 9.5M15 8v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-emerald-600`}>
          <path
            d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M9.5 14.5V9.5l5 5V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-amber-500`}>
          <path
            d="M12 3c-3 0-3 1.5-3 3v2h6v1H7c-2 0-4 1.5-4 4s1.5 4 4 4h2v-2c0-2 1.5-3 3-3h4c1.5 0 3-1 3-3V6c0-1.5-1.5-3-4-3h-3Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="10.5" cy="5.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'Flutter':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-sky-500`}>
          <path d="M14 3L5 12l3 3L20 3h-6Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M14 13l-4 4 4 4h6l-4-4 4-4h-6Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-orange-500`}>
          <path d="M7 15h10a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 7.7 7 4 4 0 0 0 7 15Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.7" />
          <path d="M6 18.5c3.5 2 8.5 2 12 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-amber-500`}>
          <path d="M5 18L7.5 4.5 11.5 11l3-5L19 18l-7 3.5L5 18Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'TensorFlow':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-orange-600`}>
          <path d="M12 3l8 4.5v4l-4-2.2V21l-4-2.2V3Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 3L4 7.5v4l4-2.2V21l4-2.2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-blue-600`}>
          <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 10h5M9.5 10v7M17 11.5c-1-.7-2.5-.5-2.5.8 0 1.4 2.8 1.2 2.8 2.8 0 1.3-1.6 1.7-3 1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-emerald-600`}>
          <path d="M12 3s5 4.5 5 10a5 5 0 0 1-10 0c0-5.5 5-10 5-10Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 10v11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-indigo-600`}>
          <ellipse cx="12" cy="7" rx="7" ry="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 7v10c0 1.66 3.13 3 7 3s7-1.34 7-3V7" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-sky-600`}>
          <rect x="6" y="8" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="10.2" y="8" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="10.2" y="4" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="14.5" y="8" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 13.5h17c0 3.5-3 6-8.5 6S3 17 3 13.5Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'Figma':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-rose-500`}>
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6ZM12 3h3a3 3 0 0 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 0 1 0-6ZM9 15h3v3a3 3 0 1 1-3-3Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="15" cy="12" r="3" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
  }
}
