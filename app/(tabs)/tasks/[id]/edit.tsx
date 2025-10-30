import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import { Appbar } from "react-native-paper";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useUsers } from "@entities/user";
import { useTasks, TaskForm } from "@entities/task";
import type { Task, User } from "@shared/db/schema";

export default function TaskEditScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const taskId = useMemo(() => Number(id), [id]);

  const router = useRouter();
  const tasksQuery = useTasks();
  const usersQuery = useUsers();

  const [task, setTask] = useState<Task | undefined>();
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    (async () => {
      const [t, u] = await Promise.all([
        tasksQuery.findById(taskId),
        usersQuery.findAll(),
      ]);
      setTask(t ?? undefined);
      setUsers(u);
    })();
  }, [taskId]);

  return (
    <View style={{ flex: 1 }}>

      {task && (
        <TaskForm
          users={users}
          initial={task}
          submitLabel="Сохранить"
          onSubmit={async (payload) => {
            await tasksQuery.update(taskId, {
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
      )}
    </View>
  );
}
