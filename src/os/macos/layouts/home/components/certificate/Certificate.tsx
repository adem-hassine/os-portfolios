import { Carousel } from '@/os/macos/components/carousel';
import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import { certificationData } from '@/os/macos/data/certifications';
import { useTranslation } from 'react-i18next';

interface Certification {
  id: number;
  title: string;
  badge: string;
  description: string;
  link?: string;
}

const certificationBadgeImages: Record<string, string> = {
};

export default function Certificate() {
  const { t, i18n } = useTranslation('pages');
  const lang = (i18n.resolvedLanguage ?? i18n.language) as 'en' | 'fr';

  const certifications: Certification[] = certificationData.map((cert: any) => ({
    id: cert.id,
    title: cert.title[lang],
    badge: cert.badge,
    description: cert.description[lang],
    link: cert.link,
  }));

  return (
    <section id="certifications" className="mt-5 md:mt-12">
      <div className={'flex justify-center mb-3'}>
        <div className={'border-1 border-purple-light rounded-full px-3 py-1 md:py-2 hover-pill'}>
          <p className={'text-purple-light font-medium text-[16px] '}>{t('certifications.badge')}</p>
        </div>
      </div>
      <h2 className="text-[22px] md:text-[32px] font-semibold text-center">{t('certifications.heading')}</h2>

      <div className={'flex justify-center'}>
        <p className="mt-2 text-gray-600 font-medium text-center md:w-[50%] mx-auto text-[16px] md:text-[18px]">
          {t('certifications.subtitle')}
        </p>
      </div>
      <div className="mt-6  bg-white rounded-xl  p-[2px] flex justify-center shadow-[0_0_0_2px_#F0F1F2] hover-card">
        <div className={'bg-light w-full hidden-false rounded-xl py-[15px] px-[8px] md:p-[15px]'}>
          <Carousel
            showButtons
            buttonsContainerClass="flex justify-center gap-3 mt-3"
            buttonClass="carousel-btn"
            items={certifications}
            renderItem={cert => (
              <div key={cert.id} className="embla__slide flex-[0_0_100%] px-2">
                <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-3 w-full h-full">
                  <div className="flex justify-between items-start">
                    <div className="h-10 w-10 rounded-xl bg-purple-100 text-purple-700 font-bold flex items-center justify-center">
                      {certificationBadgeImages[cert.badge] ? (
                        <img src={certificationBadgeImages[cert.badge]} alt={`${cert.badge} certification badge`} className="h-8 w-8 object-contain" />
                      ) : (
                        cert.badge
                      )}
                    </div>
                    <IcoMoonIcon name="badge" className="text-primary text-2xl" />
                  </div>
                  <h3 className="text-[17px] md:text-[20px]  font-semibold">{cert.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">{cert.description} </p>
                  {cert.link && (
                    <div className={'mt-auto flex justify-end'}>
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-light font-medium underline underline-offset-2 scale"
                      >
                        {t('certifications.linkText')}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </section>
  );
}
