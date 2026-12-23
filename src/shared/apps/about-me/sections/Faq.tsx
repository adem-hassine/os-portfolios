import { useState } from 'react';
import { Ico } from '../../_shared/icons';
import { L } from '../../_shared/l10n';
import { FAQ_ITEMS } from '../data';

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className="mt-12 pb-6">
      <h2 className="mb-4 text-2xl font-bold text-gray-900">
        {L('Frequently Asked Questions', 'Questions fréquentes')}
      </h2>
      <div className="divide-y divide-gray-200 border-t border-gray-200">
        {FAQ_ITEMS.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 py-3.5 text-left text-[13.5px] font-medium text-gray-800"
              >
                {item.q}
                <Ico
                  name="chevron"
                  className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && <p className="pb-4 pr-8 text-[13px] leading-relaxed text-gray-500">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Faq;
