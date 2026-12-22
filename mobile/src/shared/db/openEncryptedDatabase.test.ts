import { openDatabaseSync } from 'expo-sqlite';

import { openEncryptedDatabase } from './openEncryptedDatabase';

jest.mock('expo-sqlite', () => ({ openDatabaseSync: jest.fn() }));
jest.mock('@/shared/security/databaseKey', () => ({ getDatabaseKey: () => 'ab12' }));

function mockDatabase(cipherRow: { cipher_version: string } | null) {
  const database = {
    execSync: jest.fn(),
    getFirstSync: jest.fn(() => cipherRow),
    closeSync: jest.fn(),
  };
  jest.mocked(openDatabaseSync).mockReturnValue(database as never);
  return database;
}

test('sets the key before anything else', () => {
  const database = mockDatabase({ cipher_version: '4.6.1 community' });

  expect(openEncryptedDatabase()).toBe(database);
  expect(database.execSync.mock.calls[0]).toEqual([`PRAGMA key = "x'ab12'"`]);
});

test('closes the database and stops when SQLCipher is missing', () => {
  const database = mockDatabase(null);

  expect(() => openEncryptedDatabase()).toThrow('SQLCipher');
  expect(database.closeSync).toHaveBeenCalled();
});
