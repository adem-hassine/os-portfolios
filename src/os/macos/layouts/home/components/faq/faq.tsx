import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQ() {
  const { t } = useTranslation('pages');
  const [open, setOpen] = useState<number | null>(null);
  const faqs = t('faq.items', { returnObjects: true }) as FAQ[];

  return (
    <section id="FAQ" className="mt-5 md:mt-12 pb-6 md:pb-10">
      <div className={'flex justify-center mb-3'}>
        <div className={'border-1 border-purple-light rounded-full px-3 py-1 md:py-2 hover-pill'}>
          <p className={'text-purple-light font-medium text-[16px]'}>{t('faq.badge')}</p>
        </div>
      </div>
      <h2 className="text-[22px] md:text-[32px] font-semibold text-center">{t('faq.heading')}</h2>
      <div className={'flex justify-center'}>
        <p className="mt-2 text-gray-600 font-medium text-center md:w-[60%] mx-auto text-[16px] md:text-[18px]">{t('faq.subtitle')}</p>
      </div>
      <div className="mt-6  mx-auto space-y-4">
        {faqs.map((f, i) => (
          <div key={i} className="border rounded-lg p-4 border-[#F0F1F2] hover-card">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between text-lg font-medium cursor-pointer"
            >
              <p className={'font-semibold text-[16px] md:text-[20px]'}> {f.question}</p>
              <div className={'w-[100px] flex justify-end'}>
                <div
                  className={
                    ' flex items-center justify-center outline-2 outline-[#F0F1F2] dark:outline-white/10 border-4 border-white dark:border-neutral-700 bg-[#F6F6F6] dark:bg-neutral-800 w-[40px] h-[40px] md:w-[50px] md:h-[50px] rounded-4xl transition-transform duration-200 ease-out\n'
                    + '               hover:scale-110 hover:shadow-[0_0_15px_rgba(103,115,189,0.5)]'
                  }
                >
                  <IcoMoonIcon name={open === i ? 'minus' : 'plus'} className="text-[15px]" />
                </div>
              </div>
            </button>
            {open === i && <p className="mt-2 text-gray-600">{f.answer}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
