import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightBackdrop = tone === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center overflow-hidden shrink-0 ${
          isLightBackdrop
            ? 'bg-white rounded-xl px-1.5 py-0.5'
            : 'bg-white rounded-xl px-2.5 py-1 shadow-xs'
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={BRAND.fullName}
          className={`w-auto object-contain ${
            compact ? 'h-7 sm:h-8 max-w-[116px]' : 'h-8 sm:h-9 max-w-[140px]'
          }`}
          referrerPolicy="no-referrer"
        />
      </span>
    </span>
  );
}
