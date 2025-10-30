import { Stack } from "expo-router";

export default function TasksLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Все задачи",
        }}
      />
      <Stack.Screen
        name="new"
        options={{
          title: "Новая задача",
        }}
      />
      <Stack.Screen
        name="[id]/edit"
        options={{
          title: "Редактировать задачу",
        }}
      />
    </Stack>
  );
}
