import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Precision medical imaging aperture + healthcare cross mark */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="8"
          fill={isLight ? 'rgba(255,255,255,0.08)' : '#0B2345'}
          stroke={isLight ? 'rgba(255,255,255,0.22)' : '#0B2345'}
          strokeWidth="1.5"
        />
        {/* Corner imaging registration brackets */}
        <path
          d="M9 14V10.5C9 9.67 9.67 9 10.5 9H14"
          stroke="#087FC4"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M31 14V10.5C31 9.67 30.33 9 29.5 9H26"
          stroke="#087FC4"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M9 26V29.5C9 30.33 9.67 31 10.5 31H14"
          stroke="#087FC4"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M31 26V29.5C31 30.33 30.33 31 29.5 31H26"
          stroke="#087FC4"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Precision clinical cross */}
        <rect x="17.5" y="12.5" width="5" height="15" rx="1.2" fill="#FFFFFF" />
        <rect x="12.5" y="17.5" width="15" height="5" rx="1.2" fill="#FFFFFF" />
        {/* Optical focal point */}
        <circle cx="20" cy="20" r="1.75" fill="#087FC4" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] sm:text-[18px] font-extrabold tracking-[-0.02em] ${
            isLight ? 'text-white' : 'text-[#0B2345]'
          }`}
        >
          AESHA
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.2em] uppercase ${
            isLight ? 'text-[#9ED3F5]' : 'text-[#087FC4]'
          }`}
        >
          Health Care
        </span>
      </div>
    </div>
  );
};
