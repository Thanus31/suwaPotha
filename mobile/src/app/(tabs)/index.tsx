import { useTranslation } from 'react-i18next';

import { EmptyScreen } from '@/shared/ui/EmptyScreen';

export default function TodayRoute() {
  const { t } = useTranslation();
  return <EmptyScreen title={t('tabs.today')} message={t('empty')} />;
}
