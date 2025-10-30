import { useEffect, useState, useMemo } from "react";
import { View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { List, IconButton, Avatar, Divider, FAB } from "react-native-paper";
import { useUsers } from "@entities/user";
import type { UserWithTasks } from "@shared/db/schema";

export default function UserTasksScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const userId = useMemo(() => Number(id), [id]);

  const router = useRouter();
  const userQuery = useUsers();

  const [user, setUser] = useState<UserWithTasks | undefined>();

  useEffect(() => {
    (async () => {
      const u = await userQuery.findByIdWithTasks(userId);
      setUser(u ?? undefined);
    })();
  }, [userId]);

  return (
    <View style={{ flex: 1 }}>
      <List.Section>
        <List.Subheader>
          {user ? `Задачи: ${user.name}` : "Задачи пользователя"}
        </List.Subheader>

        {user?.tasks.map((t) => (
          <View key={t.id}>
            <List.Item
              title={t.title}
              description={`${t.status} • priority ${t.priority}${
                t.description ? " — " + t.description : ""
              }`}
              left={(props) => (
                <List.Icon {...props} icon="clipboard-text-outline" />
              )}
              right={() => (
                <IconButton
                  icon="pencil"
                  // onPress={() => router.push(`/(tabs)/tasks/${t.id}/edit`)}
                  accessibilityLabel="Редактировать задачу"
                />
              )}
            />
            <Divider />
          </View>
        ))}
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
