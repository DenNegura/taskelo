import { DatabaseProvider } from "@shared/db/DatabaseProvider";
import { Stack } from "expo-router";
import { PaperProvider, MD3LightTheme } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";

const DATABASE_NAME = "taskelo.db";

export default function RootLayout() {
  return (
    <DatabaseProvider databaseName={DATABASE_NAME}>
      <PaperProvider theme={MD3LightTheme}>
        <SafeAreaProvider>
          <Stack
            screenOptions={{
              headerShown: false,
            }}
          >
            <Stack.Screen name="(tabs)" />
          </Stack>
        </SafeAreaProvider>
      </PaperProvider>
    </DatabaseProvider>
  );
}
