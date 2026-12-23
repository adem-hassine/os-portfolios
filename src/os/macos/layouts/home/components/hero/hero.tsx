import { cdn } from '@/shared/utils/cdn';

const ai = cdn('ai.webp');
import Stars from '@/os/macos/components/rating-stars/rating-stars.tsx';

import { useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Carousel } from '@/os/macos/components/carousel/carousel.tsx';
import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon.tsx';

const summaryComponents = {
  highlight: <span className="font-medium text-black" />,
};

export default function Hero() {
  const { t } = useTranslation('pages');
  const [ads, setAds] = useState([
    {
      id: 2,
      title: t('hero.advert.title'),
      img: ai,
      description: t('hero.advert.description'),
    },
  ]);

  // Function to remove an ad by id
  const handleRemoveAd = (id: number) => {
    setAds(prev => prev.filter(item => item.id !== id));
  };

  return (
    <section>
      {/* Header section */}
      <div
        id="About"
        className="bg-[radial-gradient(circle,#8A9AD6_0%,#6773BD_100%)] text-light px-4 sm:px-6 py-4 sm:py-5 rounded-2xl shadow hover-card"
      >
        <Stars count={5} color="#F9AFB0" size="text-lg sm:text-xl" />
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 md:gap-6">
          <div className="flex flex-col justify-between pt-2">
            <h2 className="text-sm sm:text-lg font-medium">{t('hero.trusted')}</h2>
            <div className="flex items-center mt-2 xl:mt-0">
              <IcoMoonIcon name="thumbtack" className="me-1 text-[20px] sm:text-[24px]" />
              <p className="font-medium text-[13px] sm:text-[14px]">{t('hero.location')}</p>
            </div>
          </div>
          <div className="xl:text-right pt-2 xl:pt-3">
            <p className="font-bold text-[14px] sm:text-[16px] md:text-[20px] lg:text-[24px]">{t('hero.tagline')}</p>
            <p className="pt-2 font-medium text-[14px] md:text-[18px] lg:text-[20px]">{t('hero.email')}</p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div>
        <div className="grid grid-cols-1 xl:grid-cols-6 gap-3 md:gap-6 pt-3">
          <div className={`${ads.length > 0 ? 'xl:col-span-4' : 'xl:col-span-6'} bg-light p-3 sm:p-5 rounded-xl hover-card`}>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-3">
              <h3 className="font-semibold text-[20px] sm:text-[24px]">{t('hero.name')}</h3>
              <p className="font-semibold text-[14px] sm:text-[16px] text-gray-600">{t('hero.title')}</p>
            </div>
            <p className="text-[14px] sm:text-[16px] text-lightGray leading-relaxed">
              <Trans i18nKey="hero.summary" ns="pages" components={summaryComponents} />
            </p>
          </div>

          {/* Render carousel only if ads are available */}
          {ads.length > 0 && (
            <div className="xl:col-span-2 bg-light p-3 sm:p-4 pb-1 rounded-xl hover-card">
              <Carousel
                showDots
                showButtons
                dotsContainerClass="flex items-center space-x-1.5"
                dotClass="w-[30px] h-1 rounded-md bg-black/40 hover:bg-black/70 transition-all cursor-pointer"
                activeDotClass="w-[30px] h-1 rounded-md bg-gray-900 transition-all cursor-pointer"
                buttonsContainerClass="flex space-x-2"
                buttonIconClass="text-[9px] text-white"
                containerClass="flex justify-between pb-2"
                buttonClass="w-7 h-7 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                enableFade={true}
                items={ads}
                renderItem={ad => (
                  <div className="pb-8 sm:pb-10">
                    <div className="flex justify-between items-start pb-3">
                      <span className="font-medium text-[14px] sm:text-[15px] flex-1 pr-2">{ad.title}</span>
                      <IcoMoonIcon
                        name="close"
                        className="text-lg sm:text-xl cursor-pointer hover:text-red-500 transition-colors flex-shrink-0"
                        onClick={() => handleRemoveAd(ad.id)}
                      />
                    </div>
                    <div className="flex justify-center mb-3">
                      <img src={ad.img} alt={ad.title} className="w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] object-contain" />
                    </div>
                    <p className="font-medium text-[13px] sm:text-[16px] leading-relaxed">{ad.description}</p>
                  </div>
                )}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
