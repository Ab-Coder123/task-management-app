'use client';

import React from 'react';
import { useBranding } from '@/lib/hooks/useBranding';

interface GeometricTLogoMarkProps {
  size?: 'sm' | 'md' | 'lg';
  logoUrl?: string;
  alt?: string;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'h-8 w-8 rounded-xl', svg: 20 },
  md: { box: 'h-9 w-9 rounded-xl', svg: 23 },
  lg: { box: 'h-12 w-12 rounded-2xl', svg: 30 },
};

/**
 * Concept #3: Geometric T Monogram + Emerald Active Status Dot.
 * Renders custom company logo seamlessly when configured by Super Admin.
 */
export function GeometricTLogoMark({
  size = 'md',
  logoUrl,
  alt = 'شعار المنصة',
  className = '',
}: GeometricTLogoMarkProps) {
  const dim = SIZE_MAP[size];

  if (logoUrl) {
    return (
      <div
        className={`flex ${dim.box} shrink-0 items-center justify-center overflow-hidden bg-white dark:bg-[#111c34] border border-border/60 dark:border-transparent shadow-100 dark:shadow-200 ${className}`}
      >
        <img
          src={logoUrl}
          alt={alt}
          className="h-full w-full object-contain p-1"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex ${dim.box} shrink-0 items-center justify-center bg-[#0b1120] dark:bg-[#111c34] border border-slate-800/80 dark:border-transparent shadow-200 ${className}`}
      aria-hidden="true"
    >
      <svg
        width={dim.svg}
        height={dim.svg}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="6" y="7" width="28" height="7" rx="3.5" fill="#38BDF8" />
        <rect x="16.5" y="7" width="7" height="26" rx="3.5" fill="#3B82F6" />
        <circle cx="29.5" cy="28.5" r="4.5" fill="#10B981" />
      </svg>
    </div>
  );
}

interface BrandIdentityProps {
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
  overrideName?: string;
  overrideSubtitle?: string;
  overrideLogoUrl?: string;
}

export default function BrandIdentity({
  showSubtitle = true,
  size = 'md',
  overrideName,
  overrideSubtitle,
  overrideLogoUrl,
}: BrandIdentityProps) {
  const { branding } = useBranding();

  const name = overrideName !== undefined ? overrideName : branding.companyName;
  const subtitle = overrideSubtitle !== undefined ? overrideSubtitle : branding.companySubtitle;
  const logoUrl = overrideLogoUrl !== undefined ? overrideLogoUrl : branding.logoUrl;

  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <GeometricTLogoMark size={size} logoUrl={logoUrl} alt={name} />
      <div className="text-right">
        <span className="text-base font-extrabold text-foreground tracking-tight block leading-tight">
          {name || 'مدير المهام'}
        </span>
        {showSubtitle && subtitle ? (
          <span className="text-[10px] font-bold text-primary tracking-wider block leading-tight">
            {subtitle}
          </span>
        ) : null}
      </div>
    </div>
  );
}
