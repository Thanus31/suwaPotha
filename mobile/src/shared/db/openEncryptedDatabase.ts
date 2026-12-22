import { openDatabaseSync, type SQLiteDatabase } from 'expo-sqlite';

import { getDatabaseKey } from '@/shared/security/databaseKey';

/**
 * Opens the local database, refusing to continue if SQLCipher is missing.
 * Plain SQLite ignores `PRAGMA key`, so without this check health data
 * would be saved unencrypted and no error would appear.
 */
export function openEncryptedDatabase(): SQLiteDatabase {
  const database = openDatabaseSync('suwapotha.db');

  try {
    database.execSync(`PRAGMA key = "x'${getDatabaseKey()}'"`);

    const cipher = database.getFirstSync<{ cipher_version: string }>('PRAGMA cipher_version');
    if (!cipher?.cipher_version) {
      throw new Error('SQLCipher is not available in this build');
    }

    database.execSync('PRAGMA foreign_keys = ON');
    return database;
  } catch (error) {
    database.closeSync();
    throw error;
  }
}
