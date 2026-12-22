import { useTranslation } from 'react-i18next';

import { EmptyScreen } from '@/shared/ui/EmptyScreen';

export default function RecordsRoute() {
  const { t } = useTranslation();
  return <EmptyScreen title={t('tabs.records')} message={t('empty')} />;
}
