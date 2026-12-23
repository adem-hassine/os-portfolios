import type { ReactNode } from 'react';

interface SideGroupProps {
  title: string;
  dark: boolean;
  children: ReactNode;
}

export function SideGroup({ title, dark, children }: SideGroupProps) {
  return (
    <div className="mt-4 first:mt-2">
      <div
        className={`px-3 pb-2 text-[10.5px] font-semibold uppercase tracking-wider ${
          dark ? 'text-gray-500' : 'text-gray-400'
        }`}
      >
        {title}
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

export default SideGroup;
