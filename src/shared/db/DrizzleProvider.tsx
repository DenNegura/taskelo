// src/shared/db/DrizzleProvider.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle, type ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";
import { migrate } from "drizzle-orm/expo-sqlite/migrator";
import * as schema from "./schema";
import migrations from "@drizzle/migrations";

type DrizzleCtx = {
  db: ExpoSQLiteDatabase<typeof schema> | null;
  ready: boolean;
};

const DrizzleContext = createContext<DrizzleCtx>({ db: null, ready: false });

export function DrizzleProvider({ children }: { children: React.ReactNode }) {
  const sqlite = useSQLiteContext();

  const [state, setState] = useState<DrizzleCtx>({ db: null, ready: false });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await sqlite.execAsync("PRAGMA foreign_keys = ON;");

      const db = drizzle(sqlite, { schema, logger: true });

      await migrate(db, migrations);

      if (!cancelled) setState({ db, ready: true });
    })();
    return () => {
      cancelled = true;
    };
  }, [sqlite]);

  return (
    <DrizzleContext.Provider value={state}>
      {state.ready ? children : null}
    </DrizzleContext.Provider>
  );
}

export function useDrizzleContext() {
  const ctx = useContext(DrizzleContext);
  if (!ctx.db) throw new Error("DB is not initialized yet");
  return ctx.db;
}
