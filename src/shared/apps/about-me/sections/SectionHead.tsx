import { Ico } from '../../_shared/icons';

interface SectionHeadProps {
  title: string;
  action?: string;
  onAction?: () => void;
}

export function SectionHead({ title, action, onAction }: SectionHeadProps) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      {action && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-orange-600 hover:text-orange-700"
        >
          {action}
          <Ico name="arrow" className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export default SectionHead;
