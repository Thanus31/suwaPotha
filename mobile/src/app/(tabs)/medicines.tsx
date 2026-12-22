import { useTranslation } from 'react-i18next';

import { EmptyScreen } from '@/shared/ui/EmptyScreen';

export default function MedicinesRoute() {
  const { t } = useTranslation();
  return <EmptyScreen title={t('tabs.medicines')} message={t('empty')} />;
}
