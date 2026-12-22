import { useTranslation } from 'react-i18next';

import { EmptyScreen } from './EmptyScreen';

export function StartupError() {
  const { t } = useTranslation();
  return <EmptyScreen title="SuwaPotha" message={t('startupError')} />;
}
