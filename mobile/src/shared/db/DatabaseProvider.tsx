import { drizzle, type ExpoSQLiteDatabase } from 'drizzle-orm/expo-sqlite';
import { migrate } from 'drizzle-orm/expo-sqlite/migrator';
import { createContext, use, useEffect, useState, type ReactNode } from 'react';

import migrations from './migrations/migrations';
import { openEncryptedDatabase } from './openEncryptedDatabase';
import * as schema from './schema';

type Database = ExpoSQLiteDatabase<typeof schema>;
type State = { status: 'opening' } | { status: 'failed' } | { status: 'ready'; database: Database };

const DatabaseContext = createContext<Database | null>(null);

async function openAndMigrate(): Promise<Database> {
  const database = drizzle(openEncryptedDatabase(), { schema });
  await migrate(database, migrations);
  return database;
}

type Props = { children: ReactNode; fallback: ReactNode; error: ReactNode };

export function DatabaseProvider({ children, fallback, error }: Props) {
  const [state, setState] = useState<State>({ status: 'opening' });

  useEffect(() => {
    openAndMigrate().then(
      (database) => setState({ status: 'ready', database }),
      () => setState({ status: 'failed' }),
    );
  }, []);

  if (state.status === 'opening') return fallback;
  if (state.status === 'failed') return error;
  return <DatabaseContext value={state.database}>{children}</DatabaseContext>;
}

export function useDatabase(): Database {
  const database = use(DatabaseContext);
  if (!database) throw new Error('useDatabase must be used inside DatabaseProvider');
  return database;
}
