import { getRandomBytes } from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

const KEY_NAME = 'database_key';
const options: SecureStore.SecureStoreOptions = {
  // Readable by background work after the first unlock; never leaves this phone.
  keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
};

/** Returns this phone's 256-bit database key as hex, creating it on first use. */
export function getDatabaseKey(): string {
  const existing = SecureStore.getItem(KEY_NAME, options);
  if (existing) return existing;

  const key = Array.from(getRandomBytes(32), (byte) => byte.toString(16).padStart(2, '0')).join('');
  SecureStore.setItem(KEY_NAME, key, options);
  return key;
}
