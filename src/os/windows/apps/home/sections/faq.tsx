import { faq } from '@/os/windows/config/content';
import { pick, t } from '@/os/windows/config/i18n';
import { useState } from 'react';
import { SectionIntro } from '../ui';

/** The accordion. Only one answer is open at a time, as in the design. */
export function Faq() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section>
      <SectionIntro badge={t('home.faqBadge')} title={t('home.faqTitle')} subtitle={t('home.faqSubtitle')} />

      <div className="flex flex-col gap-3">
        {(faq as any[]).map(item => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-full border border-black/[0.06] bg-white/80 dark:border-white/10 dark:bg-white/[0.05] aria-expanded:rounded-2xl"
              style={isOpen ? { borderRadius: 16 } : undefined}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left"
              >
                <span className="text-[13.5px] font-medium text-[#0068dc] dark:text-[#8cc4ff]">{pick(item.question)}</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0079ff] text-white">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                    <path d="M12 5v14" className={isOpen ? 'opacity-0' : ''} strokeLinecap="round" />
                    <path d="M5 12h14" strokeLinecap="round" />
                  </svg>
                </span>
              </button>

              {isOpen && <p className="px-5 pb-4 text-[12.5px] leading-relaxed text-slate-700 dark:text-slate-300">{pick(item.answer)}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Faq;
