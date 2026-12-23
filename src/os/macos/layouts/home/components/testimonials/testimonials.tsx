import { UpworkIcon } from '@/assets/images';
import { Carousel } from '@/os/macos/components/carousel';
import { testimonialData } from '@/os/macos/data/testimonials';
import { cdn } from '@/shared/utils/cdn';
import type { TestimonialItem } from '@/os/macos/types/TestimonialItem';
import { useTranslation } from 'react-i18next';
import { TestimonialCard } from './TestimonialCard';

const platformMap: Record<number, string> = {
  1: cdn('platforms/linkedin.webp'),
  2: cdn('platforms/freelancer.webp'),
  3: cdn('platforms/coursera.webp'),
  4: UpworkIcon,
};

const imageMap: Record<number, string> = {
  1: cdn('clients/Reinhard.webp'),
  2: cdn('clients/Abdulrahmen.webp'),
  3: cdn('clients/Micaela.webp'),
  4: cdn('clients/Vishal.webp'),
};

export default function Testimonials() {
  const { t, i18n } = useTranslation('pages');
  const lang = (i18n.resolvedLanguage ?? i18n.language) as 'en' | 'fr';

  const testimonials: TestimonialItem[] = testimonialData.map((item: any) => ({
    id: item.id,
    clientImage: imageMap[item.id] || '',
    clientName: item.name?.[lang] ?? item.name ?? '',
    clientCompanyName: item.company?.[lang] ?? item.company ?? '',
    clientTitle: item.title?.[lang] ?? item.title ?? '',
    country: item.country?.[lang] ?? item.country ?? '',
    countryCode: item.countryCode ?? '',
    platformImage: platformMap[item.id] || UpworkIcon,
    testimonial: item.testimonial?.[lang] ?? item.testimonial ?? '',
  }));

  return (
    <section id="testimonials" className="mt-5 md:mt-12">
      <div className={'flex justify-center mb-3'}>
        <div className={'border-1 border-purple-light rounded-full px-3 py-1 md:py-2 hover-pill'}>
          <p className={'text-purple-light font-medium text-[16px]'}>{t('testimonials.badge')}</p>
        </div>
      </div>
      <h2 className="text-[22px] md:text-[32px] font-semibold text-center">{t('testimonials.heading')}</h2>
      <div className={'flex justify-center'}>
        <p className="mt-2 text-gray-600 font-medium text-center md:w-[50%] mx-auto text-[16px] md:text-[18px]">
          {t('testimonials.subtitle')}
        </p>
      </div>

      <div className="mt-6  hover-card bg-white rounded-xl  p-[2px] flex justify-center shadow-[0_0_0_2px_#F0F1F2]">
        <div className={'bg-light w-full hidden-false rounded-xl py-[15px] px-[8px] md:p-[15px]'}>
          <Carousel
            showButtons
            buttonClass="carousel-btn"
            buttonsContainerClass="flex justify-center gap-3 mt-3"
            items={testimonials}
            renderItem={(cert: TestimonialItem) => (
              <div key={cert.id} className="embla__slide flex-[0_0_100%] md:px-2 h-full">
                <TestimonialCard testimonial={cert} />
              </div>
            )}
          />
        </div>
      </div>
    </section>
  );
}
