import React from 'react';

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
  lightText?: boolean;
}

export default function Logo({ className = '', showSubtitle = true, lightText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Recreated high-fidelity faceted geometric W icon */}
      <svg
        viewBox="0 0 120 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-9 flex-shrink-0"
      >
        <defs>
          {/* Leg 1 Gradients */}
          <linearGradient id="grad-yellow" x1="15" y1="18" x2="35" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF000" />
            <stop offset="100%" stopColor="#FF9000" />
          </linearGradient>
          <linearGradient id="grad-orange" x1="27" y1="18" x2="47" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF7E00" />
            <stop offset="100%" stopColor="#FF1E00" />
          </linearGradient>

          {/* Leg 2 Gradients */}
          <linearGradient id="grad-dark-green" x1="35" y1="78" x2="55" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#005C2E" />
            <stop offset="100%" stopColor="#00A859" />
          </linearGradient>
          <linearGradient id="grad-light-green" x1="47" y1="78" x2="67" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00B050" />
            <stop offset="100%" stopColor="#92D050" />
          </linearGradient>

          {/* Leg 3 Gradients */}
          <linearGradient id="grad-light-blue" x1="55" y1="18" x2="75" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00B0F0" />
            <stop offset="100%" stopColor="#0070C0" />
          </linearGradient>
          <linearGradient id="grad-deep-blue" x1="67" y1="18" x2="87" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0055A5" />
            <stop offset="100%" stopColor="#002060" />
          </linearGradient>

          {/* Leg 4 Gradients */}
          <linearGradient id="grad-dark-violet" x1="75" y1="78" x2="95" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#491C70" />
            <stop offset="100%" stopColor="#7030A0" />
          </linearGradient>
          <linearGradient id="grad-magenta" x1="87" y1="78" x2="107" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C000C0" />
            <stop offset="100%" stopColor="#FF00FF" />
          </linearGradient>
        </defs>

        {/* Leg 1: Yellow/Orange facets */}
        <polygon points="15,18 27,18 35,78" fill="url(#grad-yellow)" />
        <polygon points="27,18 47,78 35,78" fill="url(#grad-orange)" />

        {/* Leg 2: Green facets */}
        <polygon points="35,78 47,78 55,18" fill="url(#grad-dark-green)" />
        <polygon points="47,78 67,18 55,18" fill="url(#grad-light-green)" />

        {/* Leg 3: Blue facets */}
        <polygon points="55,18 67,18 75,78" fill="url(#grad-light-blue)" />
        <polygon points="67,18 87,78 75,78" fill="url(#grad-deep-blue)" />

        {/* Leg 4: Violet/Magenta facets */}
        <polygon points="75,78 87,78 95,18" fill="url(#grad-dark-violet)" />
        <polygon points="87,78 107,18 95,18" fill="url(#grad-magenta)" />
      </svg>

      {/* Typography */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-sans font-bold text-xl tracking-wide ${
            lightText ? 'text-white' : 'text-brand-dark'
          }`}
        >
          Webspecia
        </span>
        {showSubtitle && (
          <span
            className={`text-[8px] font-medium tracking-[0.24em] uppercase mt-0.5 ${
              lightText ? 'text-text-muted' : 'text-text-faint'
            }`}
          >
            Simplifying Growth
          </span>
        )}
      </div>
    </div>
  );
}
