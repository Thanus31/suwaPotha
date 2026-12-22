import { useTranslation } from 'react-i18next';

import { EmptyScreen } from '@/shared/ui/EmptyScreen';

export default function FamilyRoute() {
  const { t } = useTranslation();
  return <EmptyScreen title={t('tabs.family')} message={t('empty')} />;
}
