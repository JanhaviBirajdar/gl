import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C89B3C]/45 bg-[#10291F]/90 shadow-[0_4px_18px_rgba(200,155,60,0.2)]">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M20 6L33 15.5V32.5H7V15.5L20 6Z"
            stroke="url(#gokarnaGoldGrad)"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M14 32.5V20.5H26V32.5"
            stroke="#C89B3C"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M20 12.5V20.5M16 16.5H24"
            stroke="#E8C982"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="gokarnaGoldGrad"
              x1="7"
              y1="6"
              x2="33"
              y2="32.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#E8C982" />
              <stop offset="1" stopColor="#C89B3C" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span className="font-serif-luxury text-xl font-semibold tracking-[0.06em] text-gold-gradient sm:text-[1.4rem]">
          GOKARNA REALTY
        </span>
        {!compact && (
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.26em] text-[#E8C982]/80">
            Pune Land &amp; Plots
          </span>
        )}
      </div>
    </div>
  );
};
