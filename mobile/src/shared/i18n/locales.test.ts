import en from './locales/en.json';
import si from './locales/si.json';
import ta from './locales/ta.json';

function keysOf(value: object, prefix = ''): string[] {
  return Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'object' && child !== null
      ? keysOf(child, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

test.each([
  ['Sinhala', si],
  ['Tamil', ta],
])('%s has every English key', (_name, locale) => {
  expect(keysOf(locale).sort()).toEqual(keysOf(en).sort());
});
