import { CATEGORIES } from './data';

interface ProjectFiltersProps {
  active: string;
  dark: boolean;
  onSelect: (id: string) => void;
}

export function ProjectFilters({ active, dark, onSelect }: ProjectFiltersProps) {
  const idleCls = dark ? 'bg-white/10 text-gray-300 hover:bg-white/15' : 'bg-gray-100 text-gray-600 hover:bg-gray-200';

  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {CATEGORIES.map(cat => {
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelect(cat.id)}
            className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
              isActive ? 'bg-orange-500 text-white shadow-sm' : idleCls
            }`}
          >
            {cat.label()}
          </button>
        );
      })}
    </div>
  );
}

export default ProjectFilters;
