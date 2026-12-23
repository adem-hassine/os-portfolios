import { cdn } from '@/shared/utils/cdn';
import servicesData from '@shared-config/services.json';
import { useTranslation } from 'react-i18next';

interface Service {
  title: string;
  technologies: string;
  image: string;
}

export default function Services() {
  const { t: tPages } = useTranslation('pages');
  const services: Service[] = servicesData.map(s => ({ ...s, image: cdn(s.image) }));
  return (
    <section id="Tools" className="mt-5 md:mt-12 text-center">
      <div className={'flex justify-center mb-3'}>
        <div className={'border-1 border-purple-light rounded-full px-3 py-1 md:py-2 hover-pill'}>
          <p className={'text-purple-light font-medium text-[16px]'}>{tPages('services.badge')}</p>
        </div>
      </div>
      <h2 className="text-[22px] md:text-[32px] font-semibold">{tPages('services.heading')}</h2>
      <p className="mt-2 text-lightGray font-medium text-[16px] md:text-[18px]">{tPages('services.subtitle')}</p>
      <div className="grid md:grid-cols-2 gap-3 mt-6">
        {services.map((s, i) => (
          <div key={i} className="bg-white rounded-xl p-[2px] flex justify-center shadow-[0_0_0_2px_#F0F1F2] hover-card">
            <div className="bg-light w-full rounded-xl p-[10px] grid grid-cols-[70px_1fr] md:grid-cols-1 gap-3 items-center">
              {/* Image Block */}
              <div className="w-[70px] h-[70px] md:w-[100px] md:h-[100px] mx-auto">
                <img src={s.image} alt={s.title} className="w-full h-full object-contain" loading="lazy" decoding="async" />
              </div>

              {/* Text Block */}
              <div className="p-2 text-left">
                <h3 className="font-semibold text-[20px]">{s.title}</h3>
                <p className="mt-1 text-lightGray font-medium">{s.technologies}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
