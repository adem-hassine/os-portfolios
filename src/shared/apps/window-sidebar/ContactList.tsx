import { Ico } from '../_shared/icons';
import { CONTACT_LINKS } from './data';

export function ContactList({ dark }: { dark: boolean }) {
  const rowCls = dark ? 'text-gray-300 hover:bg-white/5' : 'text-gray-700 hover:bg-black/5';
  return (
    <>
      {CONTACT_LINKS.map(c => (
        <a
          key={c.key}
          href={c.href}
          target={c.href.startsWith('mailto:') ? undefined : '_blank'}
          rel="noreferrer"
          className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${rowCls}`}
        >
          <Ico name={c.icon} className="h-[18px] w-[18px]" />
          {c.label()}
        </a>
      ))}
    </>
  );
}

export default ContactList;
