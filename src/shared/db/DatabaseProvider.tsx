import { ActivityIndicator } from "react-native";
import React, { Suspense, useEffect } from "react";
import { SQLiteProvider, deleteDatabaseSync } from "expo-sqlite";
import { DrizzleProvider, useDrizzleContext } from "./DrizzleProvider";

export function DatabaseProvider({
  children,
  databaseName,
}: {
  children: React.ReactNode;
  databaseName: string;
}) {
  // if (__DEV__) {
  //   deleteDatabaseSync(databaseName);
  // }

  return (
    <Suspense fallback={<ActivityIndicator size="large" />}>
      <SQLiteProvider
        databaseName={databaseName}
        options={{ enableChangeListener: true }}
        useSuspense
      >
        <DrizzleProvider>{children}</DrizzleProvider>
      </SQLiteProvider>
    </Suspense>
  );
}

export const useDatabase = useDrizzleContext;
