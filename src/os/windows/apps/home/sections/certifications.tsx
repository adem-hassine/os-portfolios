import { certifications } from '@/os/windows/config/content';
import { pick, t } from '@/os/windows/config/i18n';
import { Card, CardHeader } from '../ui';

interface CertificationsProps {
  onViewAll: () => void;
}

/** Two certifications side by side, each with its badge and a "Verified" pill. */
export function Certifications({ onViewAll }: CertificationsProps) {
  const items = (certifications as any[]).slice(0, 2);

  return (
    <Card>
      <CardHeader title={t('home.certifications')} onViewAll={onViewAll} />

      <div className="grid grid-cols-1 gap-3 @lg/home:grid-cols-2">
        {items.map(cert => (
          <div
            key={cert.id}
            className="flex items-start gap-3 rounded-xl border border-black/[0.06] bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.05]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0079ff]/10 text-[13px] font-bold text-[#0068dc] dark:bg-white/10 dark:text-[#8cc4ff]">
              {cert.badge}
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold leading-snug text-slate-900 dark:text-white">{pick(cert.title)}</p>
              <p className="mt-0.5 line-clamp-1 text-[12px] text-slate-600 dark:text-slate-400">{pick(cert.description)}</p>
              <span className="mt-1.5 inline-block rounded-full border border-black/[0.08] px-2 py-[2px] text-[11px] text-slate-700 dark:border-white/15 dark:text-slate-200">
                {t('home.verified')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default Certifications;
