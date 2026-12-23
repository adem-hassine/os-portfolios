import { projects, pick } from '../../config/content';
import { Ico } from '../../_shared/icons';
import { L } from '../../_shared/l10n';
import { resolveHeroColor } from '../data';
import { CaseStudyHero } from './CaseStudyHero';
import { CaseStudyOverview } from './CaseStudyOverview';
import { ChallengeSection } from './ChallengeSection';
import { SolutionsSection } from './SolutionsSection';
import { MetricsSection } from './MetricsSection';
import { NextProjectLink } from './NextProjectLink';

interface CaseStudyViewProps {
  project: any;
  dark: boolean;
  onBack: () => void;
}

export function CaseStudyView({ project, dark, onBack }: CaseStudyViewProps) {
  const cs = project.caseStudy;
  if (!cs) return null;

  const heroBg = resolveHeroColor(project.projectColor);
  const challenge = (pick(cs.challenge) as string[]) || [];
  const solutions = (cs.solutions as any[]) || [];
  const metrics = (cs.metrics as any[]) || [];

  const currentIdx = projects.findIndex(p => p.id === project.id);
  const nextProject = currentIdx >= 0 && currentIdx + 1 < projects.length ? projects[currentIdx + 1] : null;

  return (
    <div className="pb-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-orange-500 hover:text-orange-600 transition-colors mb-5"
      >
        <Ico name="arrowLeft" className="h-3.5 w-3.5" />
        {L('Back to Portfolio', 'Retour au Portfolio')}
      </button>

      <CaseStudyHero project={project} heroBg={heroBg} />
      <CaseStudyOverview project={project} dark={dark} />
      <ChallengeSection paragraphs={challenge} dark={dark} />
      <SolutionsSection solutions={solutions} heroBg={heroBg} dark={dark} />
      <MetricsSection metrics={metrics} dark={dark} />

      {nextProject && <NextProjectLink name={nextProject.projectName} dark={dark} onOpen={onBack} />}
    </div>
  );
}

export default CaseStudyView;
