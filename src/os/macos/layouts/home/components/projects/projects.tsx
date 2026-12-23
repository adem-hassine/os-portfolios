import { useTranslation } from 'react-i18next';
import { ProjectList } from './ProjectList.tsx';

export function HomeProjects() {
  const { t } = useTranslation('pages');
  return (
    <section id="Portfolio" className="mt-5 md:mt-12 text-center">
      <div className={'flex justify-center mb-3'}>
        <div className={'border-1 border-purple-light rounded-full px-3 py-1 md:py-2 hover-pill'}>
          <p className={'text-purple-light font-medium text-[16px]'}>{t('projects.badge')}</p>
        </div>
      </div>
      <h2 className="text-[22px] md:text-[32px] font-semibold text-center">{t('projects.heading')}</h2>
      <p className="mt-2 text-lightGray font-medium text-[16px] md:text-[18px]">{t('projects.subtitle')}</p>
      <ProjectList />
    </section>
  );
}

export function WindowProjects() {
  const { t } = useTranslation('pages');
  return (
    <section id="Portfolio" className="px-3 sm:px-4 md:px-10 py-3 md:py-5 text-center">
      <h2 className="text-[22px] md:text-[32px] font-semibold text-center">{t('projects.heading')}</h2>
      <p className="mt-2 text-lightGray font-medium text-[16px] md:text-[18px] ">{t('projects.subtitle')}</p>
      <ProjectList />
    </section>
  );
}
