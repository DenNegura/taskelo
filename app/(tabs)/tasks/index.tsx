import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import { List, IconButton, Avatar, Divider, FAB } from "react-native-paper";
import { useRouter } from "expo-router";
import { useTasks } from "@entities/task";
import type { TaskWithUser } from "@shared/db/schema";

const initial = (name?: string) => name?.charAt(0)?.toUpperCase() || "U";

export default function AllTasksScreen() {
  const router = useRouter();
  const taskQuery = useTasks();

  const [tasks, setTasks] = useState<TaskWithUser[]>([]);

  const load = (): void => {
    (async () => {
      const t = await taskQuery.findAllWithUser();
      setTasks(t);
    })();
  };

  useEffect(load, []);
  taskQuery.listen(load);

  return (
    <View style={{ flex: 1 }}>
      <List.Section>
        {tasks.map((t) => {
          const u = t.user;
          return (
            <View key={t.id}>
              <List.Item
                title={t.title}
                description={`${t.status} • priority ${t.priority}${
                  t.description ? " — " + t.description : ""
                }`}
                left={() => (
                  <Avatar.Text
                    size={40}
                    label={initial(u?.name)}
                    style={{ marginRight: 8 }}
                    onTouchEnd={() => {
                      if (u)
                        router.push({
                          pathname: "/users/[id]",
                          params: { id: u.id },
                        });
                    }}
                  />
                )}
                right={() => (
                  <View style={{ flexDirection: "row" }}>
                    <IconButton
                      icon="pencil"
                      onPress={() => router.push(`/tasks/${t.id}/edit`)}
                      accessibilityLabel="Редактировать задачу"
                    />
                    <IconButton
                      icon="delete"
                      onPress={() => taskQuery.remove(t.id)}
                    />
                  </View>
                )}
                onPress={() => {}}
              />
              <Divider />
            </View>
          );
        })}
      </List.Section>
      <FAB
        icon="plus"
        onPress={() => router.push("/tasks/new")}
        style={{
          position: "absolute",
          right: 16,
          bottom: 16,
        }}
      />
    </View>
  );
}
