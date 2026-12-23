import { Ico } from '../_shared/icons';
import type { ContactRowDef } from './data';

export function ContactRow({ row }: { row: ContactRowDef }) {
  const external = row.href && !row.href.startsWith('mailto:');
  return (
    <div className="flex items-center gap-4 py-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-orange-600">
        <Ico name={row.icon} className="h-[20px] w-[20px]" sw={1.6} />
      </div>
      <span className="w-28 shrink-0 text-[14px] font-semibold text-gray-800">{row.label}</span>
      {row.href ? (
        <a
          href={row.href}
          target={external ? '_blank' : undefined}
          rel="noreferrer"
          className="truncate text-[13.5px] text-orange-600 underline-offset-2 hover:underline"
        >
          {row.value}
        </a>
      ) : (
        <span className="text-[13.5px] text-gray-600">{row.value}</span>
      )}
    </div>
  );
}

export default ContactRow;
