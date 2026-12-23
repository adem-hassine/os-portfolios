import { L } from '../../_shared/l10n';
import { SectionHeading } from './SectionHeading';

interface ChallengeSectionProps {
  paragraphs: string[];
  dark: boolean;
}

export function ChallengeSection({ paragraphs, dark }: ChallengeSectionProps) {
  if (paragraphs.length === 0) return null;
  return (
    <section className="mt-10">
      <SectionHeading title={L('The Challenge', 'Le défi')} dark={dark} />
      <div className={`mt-5 space-y-4 text-[14px] leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  );
}

export default ChallengeSection;
