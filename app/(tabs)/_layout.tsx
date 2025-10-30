// src/app/(tabs)/_layout.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Icon } from "react-native-paper";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2563EB",
      }}
    >
      <Tabs.Screen
        name="users"
        options={{
          title: "Пользователи",
          tabBarIcon: ({ color, size }) => (
            <Icon
              source="account-group"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="tasks"
        options={{
          title: "Задачи",
          tabBarIcon: ({ color, size }) => (
            <Icon
              source="clipboard-text-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
