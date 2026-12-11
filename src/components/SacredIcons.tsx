import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Fine-line antique-gold editorial SVG emblems crafted specifically for Articoli Sacri online.
 * Consistent 1.35 stroke weight, open architectural geometry, accessible aria-hidden="true".
 */
export function CategoryIcon({ slug, className = 'h-6 w-6' }: { slug: string; className?: string }) {
  const baseProps = {
    'aria-hidden': true as const,
    viewBox: '0 0 28 28',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
  };

  switch (slug) {
    case 'rosari-e-corone':
      return (
        <svg {...baseProps}>
          <circle cx="14" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.25" strokeDasharray="1.8 2.2" strokeLinecap="round" />
          <circle cx="14" cy="17.2" r="1.4" stroke="#b08d3c" strokeWidth="1.2" />
          <path d="M14 18.6V25M11.6 21.4H16.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'croci-e-crocifissi':
      return (
        <svg {...baseProps}>
          <path d="M14 4V24M8 10.5H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M11.5 7.5L14 10.5L16.5 7.5M11.5 13.5L14 10.5L16.5 13.5" stroke="#b08d3c" strokeWidth="0.9" strokeOpacity="0.85" strokeLinecap="round" />
          <circle cx="14" cy="10.5" r="2.2" stroke="#b08d3c" strokeWidth="1" />
        </svg>
      );
    case 'medaglie-e-medagliette':
      return (
        <svg {...baseProps}>
          <circle cx="14" cy="5.5" r="1.6" stroke="#b08d3c" strokeWidth="1.2" />
          <ellipse cx="14" cy="15.8" rx="6.4" ry="8.2" stroke="currentColor" strokeWidth="1.35" />
          <ellipse cx="14" cy="15.8" rx="4.2" ry="5.8" stroke="#b08d3c" strokeWidth="0.9" strokeOpacity="0.8" />
          <path d="M14 12.2V19.4M11.8 14.8H16.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'gioielli-religiosi':
      return (
        <svg {...baseProps}>
          <path d="M5.5 5.5C7.2 11.2 10.3 14 14 14C17.7 14 20.8 11.2 22.5 5.5" stroke="#b08d3c" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M14 14V23.5M11.2 17.5H16.8" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          <circle cx="14" cy="14" r="1.3" fill="#b08d3c" />
        </svg>
      );
    case 'immagini-icone-quadri-sacri':
      return (
        <svg {...baseProps}>
          <path d="M6.5 11.5C6.5 7.36 9.86 4 14 4C18.14 4 21.5 7.36 21.5 11.5V23.5H6.5V11.5Z" stroke="currentColor" strokeWidth="1.35" />
          <path d="M9 11.8C9 9.04 11.24 6.8 14 6.8C16.76 6.8 19 9.04 19 11.8V21H9V11.8Z" stroke="#b08d3c" strokeWidth="0.95" />
          <circle cx="14" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.15" />
          <path d="M10.8 19.5C11.4 17.3 12.6 16.2 14 16.2C15.4 16.2 16.6 17.3 17.2 19.5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );
    case 'statue-articoli-casa':
      return (
        <svg {...baseProps}>
          <path d="M7 23.5H21" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M9.5 23.5V19.5C9.5 15.5 11.2 12.6 14 12.6C16.8 12.6 18.5 15.5 18.5 19.5V23.5" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="14" cy="9.2" r="2.1" stroke="currentColor" strokeWidth="1.3" />
          <path d="M9.2 7.8C10.4 5.4 12.1 4.2 14 4.2C15.9 4.2 17.6 5.4 18.8 7.8" stroke="#b08d3c" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
    case 'candele-articoli-preghiera':
      return (
        <svg {...baseProps}>
          <path d="M14 4.2C15.3 6 15.9 7.3 15.9 8.5C15.9 9.6 15.05 10.5 14 10.5C12.95 10.5 12.1 9.6 12.1 8.5C12.1 7.3 12.7 6 14 4.2Z" stroke="#b08d3c" strokeWidth="1.25" />
          <rect x="10.8" y="12" width="6.4" height="10" rx="0.8" stroke="currentColor" strokeWidth="1.35" />
          <path d="M7.5 22.5H20.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M14 10.5V12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'regali-occasioni-religiose':
    default:
      return (
        <svg {...baseProps}>
          <rect x="6" y="11" width="16" height="12" rx="1" stroke="currentColor" strokeWidth="1.35" />
          <path d="M4.8 11H23.2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M14 11V23" stroke="#b08d3c" strokeWidth="1.2" />
          <path d="M14 11C11.5 11 9.5 9.6 9.5 7.9C9.5 6.8 10.4 6 11.4 6C12.8 6 13.7 7.8 14 11Z" stroke="#b08d3c" strokeWidth="1.2" />
          <path d="M14 11C16.5 11 18.5 9.6 18.5 7.9C18.5 6.8 17.6 6 16.6 6C15.2 6 14.3 7.8 14 11Z" stroke="#b08d3c" strokeWidth="1.2" />
        </svg>
      );
  }
}

export function OccasionIcon({ slug, className = 'h-5 w-5' }: { slug: string; className?: string }) {
  const baseProps = {
    'aria-hidden': true as const,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
  };

  switch (slug) {
    case 'regali-battesimo':
      return (
        <svg {...baseProps}>
          <path d="M12 4.5C9 8.5 7.2 11.3 7.2 14.1C7.2 16.8 9.35 19 12 19C14.65 19 16.8 16.8 16.8 14.1C16.8 11.3 15 8.5 12 4.5Z" stroke="currentColor" strokeWidth="1.35" />
          <path d="M12 11V16M10 13H14" stroke="#b08d3c" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'regali-prima-comunione':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="6.2" r="2.6" stroke="#b08d3c" strokeWidth="1.25" />
          <path d="M8 10.5H16C16 13.8 14.2 15.6 12 15.6C9.8 15.6 8 13.8 8 10.5Z" stroke="currentColor" strokeWidth="1.35" />
          <path d="M12 15.6V19.5M9 19.5H15" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
    case 'regali-cresima':
      return (
        <svg {...baseProps}>
          <path d="M12 19C14.8 19 17 16.8 17 14C17 10.5 14 8 12 4.5C10 8 7 10.5 7 14C7 16.8 9.2 19 12 19Z" stroke="currentColor" strokeWidth="1.35" />
          <path d="M12 19C13.3 19 14.3 17.9 14.3 16.5C14.3 14.8 13 13.6 12 12C11 13.6 9.7 14.8 9.7 16.5C9.7 17.9 10.7 19 12 19Z" stroke="#b08d3c" strokeWidth="1.15" />
        </svg>
      );
    case 'regali-padrino-madrina':
      return (
        <svg {...baseProps}>
          <path d="M6.5 17.5C8 12.2 11.4 8.2 17.5 6.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M11 11.5C9 10.5 8.5 8.8 9.5 7.5C11 8 11.8 9.5 11 11.5Z" stroke="#b08d3c" strokeWidth="1.15" />
          <path d="M14.2 9.2C14.8 7.2 16.3 6.2 17.8 6.5C17.4 8.2 16 9.4 14.2 9.2Z" stroke="#b08d3c" strokeWidth="1.15" />
          <path d="M12.5 12.5C14.6 12.2 16.2 13.3 16.5 14.8C14.8 15.1 13.1 14.2 12.5 12.5Z" stroke="#b08d3c" strokeWidth="1.15" />
        </svg>
      );
    case 'regali-matrimonio-religioso':
      return (
        <svg {...baseProps}>
          <circle cx="9.2" cy="14" r="4.2" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="14.8" cy="14" r="4.2" stroke="currentColor" strokeWidth="1.35" />
          <path d="M12 4.5V9M10.3 6.5H13.7" stroke="#b08d3c" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      );
    case 'regali-anniversario-matrimonio':
      return (
        <svg {...baseProps}>
          <path d="M12 4.2L13.6 9.4L19 10.2L14.8 13.6L16 19L12 16.1L8 19L9.2 13.6L5 10.2L10.4 9.4L12 4.2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="12" cy="12.2" r="2" stroke="#b08d3c" strokeWidth="1.1" />
        </svg>
      );
    case 'regali-religiosi-natale':
      return (
        <svg {...baseProps}>
          <path d="M12 3.5V20.5M3.5 12H20.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" stroke="#b08d3c" strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="#f8f6f0" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'regali-religiosi-pasqua':
      return (
        <svg {...baseProps}>
          <path d="M12 5V19M8 9.5H16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M6.5 17.5C7.6 15.4 9.6 14 12 14C14.4 14 16.4 15.4 17.5 17.5" stroke="#b08d3c" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M5 12H6.5M17.5 12H19M7 6.5L8.2 7.7M17 6.5L15.8 7.7" stroke="#b08d3c" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case 'regali-bambini':
      return (
        <svg {...baseProps}>
          <path d="M12 6C9.5 6 7 8 6 11.5C8.5 11.5 10.5 10.5 12 9C13.5 10.5 15.5 11.5 18 11.5C17 8 14.5 6 12 6Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M12 11.5V19M9.5 14.5H14.5" stroke="#b08d3c" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'regali-catechismo':
      return (
        <svg {...baseProps}>
          <path d="M4.5 7.5C6.8 6.5 9.6 6.5 12 8C14.4 6.5 17.2 6.5 19.5 7.5V18C17.2 17 14.4 17 12 18.5C9.6 17 6.8 17 4.5 18V7.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M12 8V18.5" stroke="#b08d3c" strokeWidth="1.2" />
        </svg>
      );
    case 'regali-pellegrinaggio':
      return (
        <svg {...baseProps}>
          <path d="M12 18.5L5.5 10.5C6.8 7.5 9.2 6 12 6C14.8 6 17.2 7.5 18.5 10.5L12 18.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M12 18.5V6M12 18.5L8.6 6.8M12 18.5L15.4 6.8" stroke="#b08d3c" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
    case 'devozione-mariana':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M8.5 15.2V9.5L12 13L15.5 9.5V15.2" stroke="#b08d3c" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'festa-santo-patrono':
    default:
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="12" cy="12" r="4.8" stroke="#b08d3c" strokeWidth="0.95" />
          <path d="M12 9V15M9.5 11.5H14.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      );
  }
}

export function EditorialOrnament({ className = '' }: IconProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 text-[#b08d3c] ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#dedbd2] to-[#b08d3c]/50" />
      <svg
        viewBox="0 0 24 14"
        className="h-3.5 w-6 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 1.5L14.8 7L12 12.5L9.2 7L12 1.5Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="4.5" cy="7" r="1.2" fill="currentColor" fillOpacity="0.6" />
        <circle cx="19.5" cy="7" r="1.2" fill="currentColor" fillOpacity="0.6" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#dedbd2] to-[#b08d3c]/50" />
    </div>
  );
}

export function AtelierFrameCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-[#b08d3c]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-[#b08d3c]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-[#b08d3c]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-[#b08d3c]/70"
      />
    </>
  );
}

export function PillarIcon({
  variant,
  className = 'h-5 w-5',
}: {
  variant: 'catalog' | 'guides' | 'transparency';
  className?: string;
}) {
  const baseProps = {
    'aria-hidden': true as const,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
  };

  if (variant === 'catalog') {
    return (
      <svg {...baseProps}>
        <rect x="4" y="4" width="6.5" height="6.5" rx="0.75" stroke="currentColor" strokeWidth="1.35" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="0.75" stroke="#b08d3c" strokeWidth="1.35" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="0.75" stroke="#b08d3c" strokeWidth="1.35" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="0.75" stroke="currentColor" strokeWidth="1.35" />
      </svg>
    );
  }

  if (variant === 'guides') {
    return (
      <svg {...baseProps}>
        <path d="M4.5 6.5C7 5.5 9.8 5.5 12 7C14.2 5.5 17 5.5 19.5 6.5V18.5C17 17.5 14.2 17.5 12 19C9.8 17.5 7 17.5 4.5 18.5V6.5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M12 7V19" stroke="#b08d3c" strokeWidth="1.25" />
      </svg>
    );
  }

  return (
    <svg {...baseProps}>
      <path d="M12 3.5L19 6.5V11.8C19 16.1 16 19.3 12 20.8C8 19.3 5 16.1 5 11.8V6.5L12 3.5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="M9.2 12.2L11.2 14.2L15 10.2" stroke="#b08d3c" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
