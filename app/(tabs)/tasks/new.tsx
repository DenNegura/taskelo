import { useEffect, useState } from "react";
import { View } from "react-native";
import { Appbar } from "react-native-paper";
import { useRouter } from "expo-router";
import { useUsers } from "@entities/user";
import { useTasks, TaskForm } from "@entities/task";
import type { User } from "@shared/db/schema";

export default function TaskCreateScreen() {
  const router = useRouter();
  const usersQuery = useUsers();
  const tasksQuery = useTasks();
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    (async () => setUsers(await usersQuery.findAll()))();
  }, []);

  return (
    <View style={{ flex: 1 }}>

      <TaskForm
        users={users}
        submitLabel="Создать"
        onSubmit={async (payload) => {
          await tasksQuery.create({
            userId: payload.userId,
            title: payload.title,
            description: payload.description ?? null,
            status: payload.status,
            priority: payload.priority,
            dueDate: payload.dueDate ?? null,
          });
          router.back();
        }}
      />
    </View>
  );
}
