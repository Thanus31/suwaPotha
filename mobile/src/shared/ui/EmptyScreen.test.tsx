import { render, screen } from '@testing-library/react-native';
import { I18nextProvider } from 'react-i18next';

import { i18n } from '@/shared/i18n';

import { EmptyScreen } from './EmptyScreen';

test('shows the title as a heading, in the font for the chosen language', async () => {
  await i18n.changeLanguage('si');

  await render(
    <I18nextProvider i18n={i18n}>
      <EmptyScreen title={i18n.t('tabs.today')} message={i18n.t('empty')} />
    </I18nextProvider>,
  );

  expect(screen.getByRole('header', { name: 'අද' })).toHaveStyle({
    fontFamily: 'NotoSansSinhala_600SemiBold',
  });
});
