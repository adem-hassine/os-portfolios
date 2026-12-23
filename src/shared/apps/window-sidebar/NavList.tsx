import { Ico } from '../_shared/icons';
import { SIDEBAR_NAV, type NavItem } from './data';

interface NavListProps {
  active?: string;
  dark: boolean;
  onNavigate?: (id: string) => void;
}

const BASE_CLS = 'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors';
const ACTIVE_CLS = 'bg-orange-500/20 text-orange-500 border-l-2 border-orange-500';

export function NavList({ active, dark, onNavigate }: NavListProps) {
  const idleCls = dark ? 'text-gray-300 hover:bg-white/5' : 'text-gray-700 hover:bg-black/5';
  const staticCls = dark ? 'text-gray-300' : 'text-gray-700';

  return (
    <>
      {SIDEBAR_NAV.map(item => (
        <NavRow
          key={item.id}
          item={item}
          isActive={active === item.id}
          idleCls={idleCls}
          staticCls={staticCls}
          onNavigate={onNavigate}
        />
      ))}
    </>
  );
}

interface NavRowProps {
  item: NavItem;
  isActive: boolean;
  idleCls: string;
  staticCls: string;
  onNavigate?: (id: string) => void;
}

function NavRow({ item, isActive, idleCls, staticCls, onNavigate }: NavRowProps) {
  if (!onNavigate) {
    return (
      <div className={`${BASE_CLS} ${isActive ? ACTIVE_CLS : staticCls}`}>
        <Ico name={item.icon} className="h-[18px] w-[18px]" />
        {item.label()}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onNavigate(item.id)}
      className={`${BASE_CLS} ${isActive ? ACTIVE_CLS : idleCls}`}
    >
      <Ico name={item.icon} className="h-[18px] w-[18px]" />
      {item.label()}
    </button>
  );
}

export default NavList;
