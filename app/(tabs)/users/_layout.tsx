import { Stack } from "expo-router";

export default function UsersStack() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Пользователи" }} />
      <Stack.Screen name="[id]" options={{ title: "Задачи пользователя" }} />
    </Stack>
  );
}
