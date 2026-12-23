import { pick } from '../../config/i18n';
import { L } from '../../_shared/l10n';

interface CaseStudyHeroProps {
  project: any;
  heroBg: string;
}

interface PillProps {
  label: string;
  value: string;
}

function Pill({ label, value }: PillProps) {
  return (
    <span className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium backdrop-blur-sm">
      {label} {value}
    </span>
  );
}

export function CaseStudyHero({ project, heroBg }: CaseStudyHeroProps) {
  const cs = project.caseStudy;
  return (
    <div className="rounded-2xl px-7 py-6 text-white" style={{ backgroundColor: heroBg }}>
      <h1 className="text-3xl font-extrabold tracking-tight">{project.projectName}</h1>
      <p className="mt-2 text-[15px] text-white/75">{pick(cs.subtitle)}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {cs.role && <Pill label={L('Role:', 'Rôle:')} value={cs.role} />}
        {cs.timeline && <Pill label={L('Timeline:', 'Durée:')} value={cs.timeline} />}
        {cs.status && <Pill label={L('Status:', 'Statut:')} value={cs.status} />}
      </div>
    </div>
  );
}

export default CaseStudyHero;
