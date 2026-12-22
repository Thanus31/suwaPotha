import { sqliteTable, text } from 'drizzle-orm/sqlite-core';

/** Sync bookkeeping, such as the last pull cursor. Health tables arrive with their features. */
export const syncState = sqliteTable('sync_state', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});
