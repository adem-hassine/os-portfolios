import { useTranslation } from 'react-i18next';

export default function VSCode() {
  const { t } = useTranslation('apps');
  return <iframe className="size-full bg-[#202020]" src="https://github1s.com" title={t('ui.vscode.title')} />;
}
