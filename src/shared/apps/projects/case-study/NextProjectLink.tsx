import { Ico } from '../../_shared/icons';
import { L } from '../../_shared/l10n';

interface NextProjectLinkProps {
  name: string;
  dark: boolean;
  onOpen: () => void;
}

export function NextProjectLink({ name, dark, onOpen }: NextProjectLinkProps) {
  return (
    <div className={`mt-10 text-center border-t pt-6 ${dark ? 'border-white/10' : 'border-gray-200'}`}>
      <span className={`text-[14px] ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
        {L('Next Project:', 'Projet suivant:')}
      </span>{' '}
      <button
        type="button"
        onClick={onOpen}
        className="inline-flex items-center gap-1 text-[14px] font-bold text-orange-500 hover:text-orange-600 transition-colors"
      >
        {name}
        <Ico name="arrow" className="h-4 w-4" />
      </button>
    </div>
  );
}

export default NextProjectLink;
