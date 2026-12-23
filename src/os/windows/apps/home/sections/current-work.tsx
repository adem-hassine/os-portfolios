import { t } from '@/os/windows/config/i18n';
import profile from '@/os/windows/config/profile';
import { Card } from '../ui';

/** "Currently working on": project name, its stack and a progress bar. */
export function CurrentWork() {
  const work = profile.currentWork as { project: string; stack: string[]; progress: number } | undefined;
  if (!work) return null;

  return (
    <Card className="flex flex-col gap-2">
      <p className="text-[12px] text-slate-600 dark:text-slate-400">{t('home.currentlyWorking')}</p>
      <p className="text-[15px] font-semibold text-slate-900 dark:text-white">{work.project}</p>

      <div className="flex flex-wrap gap-x-3 text-[12px] text-slate-600 dark:text-slate-400">
        {work.stack.map(s => (
          <span key={s}>{s}</span>
        ))}
      </div>

      <div className="mt-1 flex items-center gap-3">
        <div
          role="progressbar"
          aria-valuenow={work.progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={work.project}
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/15"
        >
          <div className="h-full rounded-full bg-[#0079ff]" style={{ width: `${work.progress}%` }} />
        </div>
        <span className="text-[12px] font-medium text-slate-800 dark:text-white">{work.progress}%</span>
      </div>
    </Card>
  );
}

export default CurrentWork;
