import { t } from '@/os/windows/config/i18n';
import type { ReactNode } from 'react';

/**
 * The panel every block on the home page sits in: a translucent rounded card
 * that reads over both wallpapers.
 */
export function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-2xl border border-black/[0.06] bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04] ${className}`}>
      {children}
    </div>
  );
}

/** A card heading with the design's optional "View all" pill on the right. */
export function CardHeader({ title, onViewAll }: { title: string; onViewAll?: () => void }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="text-[15px] font-semibold text-slate-900 dark:text-white">{title}</h2>
      {onViewAll && (
        <button
          type="button"
          onClick={onViewAll}
          className="rounded-full bg-[#0079ff] px-3 py-1 text-[12px] font-medium text-white transition-colors hover:bg-[#0068dc]"
        >
          {t('home.viewAll')}
        </button>
      )}
    </div>
  );
}

/** The small outlined pill used for tech tags. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-[#0079ff]/40 px-2.5 py-[3px] text-[11px] text-[#0068dc] dark:border-[#4da3ff]/40 dark:text-[#8cc4ff]">
      {children}
    </span>
  );
}

/**
 * The centred heading the design uses to introduce a full-width section: a
 * rounded badge, a title, then a lead paragraph.
 */
export function SectionIntro({ badge, title, subtitle }: { badge: string; title: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
      <span className="rounded-full border border-black/[0.08] bg-white/60 px-3 py-1 text-[12px] text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200">
        {badge}
      </span>
      <h2 className="text-[20px] font-semibold text-slate-900 dark:text-white">{title}</h2>
      <p className="max-w-[600px] text-[13px] text-slate-600 dark:text-slate-300">{subtitle}</p>
    </div>
  );
}
