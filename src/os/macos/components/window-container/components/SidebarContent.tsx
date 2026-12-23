import { SidebarImage } from '@/assets/images';
import { getIcoMoonIconName, IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import apps from '@/os/macos/data/apps';
import { useTranslation } from 'react-i18next';

interface SidebarContentProps {
  openApp: (id: string) => void;
  onNavigate?: () => void; // Optional callback for mobile sidebar close
}

export default function SidebarContent({ openApp, onNavigate }: SidebarContentProps) {
  const { t } = useTranslation('pages');
  const handleScrollToSection = (id: string) => {
    if (openApp) {
      openApp('home');
      setTimeout(() => {
        scrollToElement(id);
      }, 100);
    }
    // Close mobile sidebar after navigation
    if (onNavigate) {
      setTimeout(() => onNavigate(), 150);
    }
  };

  const scrollToElement = (id: string) => {
    const element =
      document.getElementById(id) || document.querySelector(`[data-section="${id}"]`) || document.querySelector(`[data-id="${id}"]`);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
      });
    } else {
      console.warn(`Section "${id}" not found`);
    }
  };

  return (
    <>
      {/* Profile Section */}
      <div className="pb-3 pt-6 md:pt-4">
        <div className="flex justify-center">
          <img
            src={SidebarImage}
            alt="profile"
            className="border-4 border-white rounded-full transition-transform duration-300 ease-out
               hover:scale-105 hover:shadow-lg hover:brightness-105 h-[180px] w-[180px] object-cover"
          />
        </div>

        <div className={'pt-1 md:px-1'}>
          <div
            className="mt-3 mb-3 flex min-h-[50px] w-full items-center gap-2 rounded-4xl border-3 border-[#F0F1F2] bg-white ps-[18px] pe-[12px] py-[8px] outline-1 outline-black/5
                        transition-transform duration-300 ease-out hover:scale-105 hover:shadow-lg hover:brightness-105"
          >
            <div className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-2xl bg-green-500/30">
              <span className="w-[8px] h-[8px] rounded-2xl bg-green-500"></span>
            </div>
            <p className="font-medium leading-snug text-[13px]">{t('sidebar.availableForHire')}</p>
          </div>
          {/* Favorites */}
          <div className="mb-6 md:pt-3 ps-1 md:px-3">
            <h3 className="text-gray-500 tracking-wide mb-3 font-medium text-[12px]">{t('sidebar.favorites')}</h3>
            <ul className="space-y-3 hover-link">
              <li
                className="flex items-center gap-2 hover:text-blue-500 transition cursor-pointer font-medium text-[12px]"
                onClick={() => handleScrollToSection('About')}
              >
                <IcoMoonIcon name="portfolio2" className="text-[22px] text-blue-500" />
                {t('sidebar.about')}
              </li>

              <li
                className="flex items-center gap-2 hover:text-blue-500 transition cursor-pointer font-medium text-[12px]"
                onClick={() => handleScrollToSection('Portfolio')}
              >
                <IcoMoonIcon name="services" className="text-[22px] text-blue-500" />
                {t('sidebar.portfolio')}
              </li>

              <li
                className="flex items-center gap-2 hover:text-blue-500 cursor-pointer transition font-medium text-[12px]"
                onClick={() => handleScrollToSection('Tools')}
              >
                <IcoMoonIcon name="tools" className="text-[22px] text-blue-500" />
                {t('sidebar.tools')}
              </li>

              <li
                className="flex items-center gap-2 hover:text-blue-500 cursor-pointer transition font-medium text-[12px]"
                onClick={() => handleScrollToSection('FAQ')}
              >
                <IcoMoonIcon name="faq" className="text-[22px] text-blue-500" />
                FAQ
              </li>
            </ul>
          </div>

          {/* Socials - Now visible on mobile sidebar */}
          <div className={'ps-1 md:px-3'}>
            <h3 className="text-gray-500 tracking-wide mb-3 font-medium text-[12px] sm:text-[12px]">{t('sidebar.socials')}</h3>
            <ul className="space-y-3 hover-link">
              {apps
                .filter(app => app.category === 'social')
                .filter(app => app.supported)
                .map(app => {
                  const iconSize = app.id === 'instagram' ? 'text-[18px]' : 'text-[17.5px]';

                  return (
                    <li
                      key={app.id}
                      className="flex items-center gap-2 hover:text-blue-500 cursor-pointer transition font-medium text-[12px]"
                    >
                      {app.id === 'facebook' ? (
                        <span className="inline-flex h-[16px] w-[16px] items-center justify-center rounded-[4px] border border-blue-500 text-blue-500">
                          <IcoMoonIcon name="facebook" className="text-[10px]" />
                        </span>
                      ) : (
                        <IcoMoonIcon name={getIcoMoonIconName(app.sidebarIcon)} className={`${iconSize} text-blue-500`} />
                      )}
                      <a target="_blank" rel="noopener noreferrer" href={app.link}>
                        {app.sidebarLabel}
                      </a>
                    </li>
                  );
                })}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
