import profile from '../../config/profile';
import { pick } from '../../config/i18n';
import { Ico, Star } from '../../_shared/icons';
import { L } from '../../_shared/l10n';

interface HeroProps {
  onOpenProjects: () => void;
}

export function Hero({ onOpenProjects }: HeroProps) {
  const summary = pick(profile.summary);
  const lines = Array.isArray(summary) ? summary : [summary];

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 @2xl/content:grid-cols-[1fr_260px]">
      <div>
        <h1 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-3xl font-extrabold tracking-tight text-gray-900">{profile.name}</span>
          <span className="text-[15px] font-semibold text-gray-700">{profile.title}</span>
        </h1>
        <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-gray-600">
          {lines.map((line: string, i: number) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: line }} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenProjects}
            className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-orange-700"
          >
            {L('View my work', 'Voir mon travail')}
            <Ico name="arrow" className="h-4 w-4" />
          </button>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-[14px] font-semibold text-gray-800 transition-colors hover:bg-gray-50"
            >
              <Ico name="download" className="h-4 w-4" />
              {L('Download CV', 'Télécharger le CV')}
            </a>
          )}
        </div>
      </div>

      <aside className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            {L('Spotlight', 'À la une')}
          </span>
          <Ico name="kebab" className="h-4 w-4 text-gray-400" />
        </div>
        <div className="my-6 flex justify-center">
          <Star className="h-20 w-20 text-fuchsia-500" filled={false} />
        </div>
        <p className="text-[13.5px] font-semibold text-gray-900">
          {L('AI will take over the world but will never replace', 'L’IA dominera le monde mais ne remplacera jamais')}
        </p>
        <p className="mt-1 text-[13.5px] font-semibold text-orange-600">
          {L('Talented.', 'le talent.')}
        </p>
      </aside>
    </div>
  );
}

export default Hero;
