import profile from '../config/profile';
import { useStore } from '@/stores';
import { Ico } from '../_shared/icons';
import { L } from '../_shared/l10n';
import { ContactList } from './ContactList';
import { NavList } from './NavList';
import { SideGroup } from './SideGroup';
import { UserCard } from './UserCard';

export interface WindowSidebarProps {
  active?: string;
  onNavigate?: (id: string) => void;
}

export function WindowSidebar({ active, onNavigate }: WindowSidebarProps) {
  const dark = useStore(s => s.dark);
  const rootCls = dark ? 'bg-[#1f2937] text-gray-200' : 'bg-[#f6f6f7] text-gray-800';
  const footerCls = dark ? 'border-white/10 text-gray-500' : 'border-black/5 text-gray-500';

  return (
    <div className={`flex h-full w-full flex-col ${rootCls}`}>
      <UserCard dark={dark} />

      <nav className="flex-1 overflow-y-auto no-scroll-bar px-3 pb-4">
        <SideGroup title={L('Navigation', 'Navigation')} dark={dark}>
          <NavList active={active} dark={dark} onNavigate={onNavigate} />
        </SideGroup>
        <SideGroup title={L('Contact', 'Contact')} dark={dark}>
          <ContactList dark={dark} />
        </SideGroup>
      </nav>

      {profile.location && (
        <div className={`flex items-center gap-1.5 border-t px-5 py-3 text-[12px] ${footerCls}`}>
          <Ico name="pin" className="h-[14px] w-[14px]" />
          {profile.location}
        </div>
      )}
    </div>
  );
}

export default WindowSidebar;
