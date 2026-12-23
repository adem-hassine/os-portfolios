import { cdn } from '@/shared/utils/cdn';
import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import { useTranslation } from 'react-i18next';

const contact = cdn('macos/contact.webp');

export function SimpleContact() {
  const { t } = useTranslation(['apps', 'pages']);
  const email = t('hero.email', { ns: 'pages' });

  return (
    <div className={'bg-white dark:bg-neutral-900 text-gray-900 dark:text-neutral-100 h-full px-15 py-5'}>
      <div className={'flex justify-center w-full'}>
        <img src={contact} alt="contact" width={'65px'} />
      </div>
      <h2 className={'text-center font-semibold text-[20px] md:text-[32px] pt-[25px]'}>{t('ui.simpleContact.title')}</h2>
      <p className={'text-center font-medium text-[16px] md:text-[22px] text-lightGray pt-[18px]'}>{t('ui.simpleContact.subtitle')}</p>
      <div className={'flex justify-center items-center w-full text-purple-light pt-10'}>
        <IcoMoonIcon name="mail" className="text-[32px] me-2" />
        <a
          href={`mailto:${email}`}
          className="text-center font-semibold text-[18px] md:text-[25px] hover:underline cursor-pointer"
        >
          {email}
        </a>
      </div>
    </div>
  );
}
