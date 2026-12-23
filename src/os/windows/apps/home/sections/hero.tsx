import { HOME_ICONS } from '@/os/windows/config/home';
import { pick, t } from '@/os/windows/config/i18n';
import profile from '@/os/windows/config/profile';

interface HeroProps {
  onViewWork: () => void;
}

/** The opening block: tagline pill, name, one-line pitch and the two CTAs. */
export function Hero({ onViewWork }: HeroProps) {
  // Split the name so only the surname takes the accent colour, as designed.
  const [first, ...rest] = String(profile.name).split(' ');
  const resume = profile.resumeUrl as string;

  return (
    <div className="flex flex-col items-start gap-4">
      <span className="rounded-full border border-black/[0.08] bg-white/60 px-3 py-1 text-[12px] text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200">
        {pick(profile.tagline)}
      </span>

      <h1 className="text-[32px] font-bold leading-tight text-slate-900 dark:text-white">
        {t('home.greeting')} <span className="text-[#0079ff] dark:text-[#3d9bff]">{first}</span>{' '}
        <span className="text-[#0079ff] dark:text-[#3d9bff]">{rest.join(' ')}</span>
      </h1>

      <p className="max-w-[420px] text-[14px] text-slate-700 dark:text-slate-300">{t('home.intro')}</p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onViewWork}
          className="rounded-full bg-[#0079ff] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#0068dc]"
        >
          {t('home.viewWork')}
        </button>

        {/*
          Rendered either way so the layout matches the design, but disabled
          until a CV is configured — a download that goes nowhere is worse than
          one that visibly isn't ready yet.
        */}
        {resume ? (
          <a
            href={resume}
            download
            className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-slate-800 transition-colors hover:bg-white/80 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
          >
            <img src={HOME_ICONS.download} alt="" aria-hidden className="h-4 w-4 object-contain" />
            {t('home.downloadCv')}
          </a>
        ) : (
          <button
            type="button"
            disabled
            title={t('home.cvUnavailable')}
            className="flex cursor-not-allowed items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-slate-800 opacity-50 dark:bg-white/10 dark:text-white"
          >
            <img src={HOME_ICONS.download} alt="" aria-hidden className="h-4 w-4 object-contain" />
            {t('home.downloadCv')}
          </button>
        )}
      </div>
    </div>
  );
}

export default Hero;
