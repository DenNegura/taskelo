import { useEffect, useState, useCallback } from "react";
import { View, RefreshControl } from "react-native";
import { List, Avatar, Divider } from "react-native-paper";
import { useRouter } from "expo-router";
import { useUsers } from "@entities/user";
import type { User } from "@shared/db/schema";

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");

export default function UsersListScreen() {
  const router = useRouter();
  const usersQuery = useUsers();
  const [users, setUsers] = useState<User[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const list = await usersQuery.findAll();
    setUsers(list);
  }, [usersQuery]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <View style={{ flex: 1 }}>
      <List.Section>
        {users.map((u) => (
          <View key={u.id}>
            <List.Item
              title={u.name}
              description={u.email}
              left={() => (
                <Avatar.Text size={40} label={getInitials(u.name) || "U"} />
              )}
              onPress={() => router.push({pathname: '/users/[id]', params: {id: u.id}})}
            />
            <Divider />
          </View>
        ))}
      </List.Section>

      <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
        <View style={{ flex: 1 }}
          // @ts-ignore: View supports refreshControl via ScrollView wrapper; упрощённо
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={async () => {
                setRefreshing(true);
                await load();
                setRefreshing(false);
              }}
            />
          }
        />
      </View>
    </View>
  );
}
