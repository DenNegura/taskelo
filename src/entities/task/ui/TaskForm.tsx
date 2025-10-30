import React, { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import {
  Button,
  HelperText,
  Menu,
  Text,
  TextInput,
  SegmentedButtons,
} from "react-native-paper";
import type { Task, User } from "@shared/db/schema";

type Props = {
  users: User[];
  initial?: Partial<Task> & { userId?: number };
  submitLabel?: string;
  onSubmit: (payload: {
    userId: number;
    title: string;
    description?: string | null;
    status: Task["status"];
    priority: number;
    dueDate?: string | null;
  }) => Promise<void> | void;
};

const STATUS_OPTIONS: Task["status"][] = [
  "todo",
  "in_progress",
  "done",
  "blocked",
];

export function TaskForm({
  users,
  initial,
  submitLabel = "Сохранить",
  onSubmit,
}: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [status, setStatus] = useState<Task["status"]>(
    (initial?.status as Task["status"]) ?? "todo"
  );
  const [priority, setPriority] = useState(String(initial?.priority ?? 3));
  const [dueDate, setDueDate] = useState(initial?.dueDate ?? "");
  const [userMenuVisible, setUserMenuVisible] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | undefined>(
    initial?.userId ?? users[0]?.id
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedUserId && users.length > 0) setSelectedUserId(users[0].id);
  }, [users]);

  const selectedUserName = useMemo(
    () => users.find((u) => u.id === selectedUserId)?.name ?? "Выберите пользователя",
    [users, selectedUserId]
  );

  const isValid =
    (selectedUserId ?? 0) > 0 &&
    title.trim().length > 0 &&
    STATUS_OPTIONS.includes(status) &&
    Number(priority) >= 1 &&
    Number(priority) <= 5;

  const handleSubmit = async () => {
    setError(null);
    if (!isValid || !selectedUserId) {
      setError("Заполните обязательные поля");
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit({
        userId: selectedUserId,
        title: title.trim(),
        description: description.trim() ? description.trim() : null,
        status,
        priority: Number(priority),
        dueDate: dueDate.trim() ? dueDate.trim() : null,
      });
    } catch (e: any) {
      setError(e?.message ?? "Не удалось сохранить");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={{ gap: 12, padding: 16 }}>
      {/* Пользователь */}
      <View>
        <Text variant="labelLarge">Пользователь</Text>
        <Menu
          visible={userMenuVisible}
          onDismiss={() => setUserMenuVisible(false)}
          anchor={
            <Button
              mode="outlined"
              onPress={() => setUserMenuVisible(true)}
              style={{ marginTop: 6 }}
            >
              {selectedUserName}
            </Button>
          }
        >
          {users.map((u) => (
            <Menu.Item
              key={u.id}
              onPress={() => {
                setSelectedUserId(u.id);
                setUserMenuVisible(false);
              }}
              title={u.name}
            />
          ))}
        </Menu>
      </View>

      {/* Заголовок */}
      <TextInput
        label="Заголовок *"
        value={title}
        onChangeText={setTitle}
        mode="outlined"
      />

      {/* Описание */}
      <TextInput
        label="Описание"
        value={description}
        onChangeText={setDescription}
        mode="outlined"
        multiline
      />

      {/* Статус */}
      <View style={{ marginTop: 8 }}>
        <Text variant="labelLarge" style={{ marginBottom: 6 }}>
          Статус
        </Text>
        <SegmentedButtons
          value={status}
          onValueChange={(v) => setStatus(v as Task["status"])}
          buttons={STATUS_OPTIONS.map((s) => ({
            value: s,
            label:
              s === "todo"
                ? "To Do"
                : s === "in_progress"
                ? "In Progress"
                : s === "done"
                ? "Done"
                : "Blocked",
          }))}
        />
      </View>

      {/* Приоритет 1..5 */}
      <TextInput
        label="Приоритет (1..5)"
        value={priority}
        onChangeText={setPriority}
        keyboardType="number-pad"
        mode="outlined"
      />

      {/* Дедлайн (ISO, опционально) */}
      <TextInput
        label="Срок (ISO, напр. 2025-12-31)"
        value={dueDate}
        onChangeText={setDueDate}
        mode="outlined"
      />

      {error ? <HelperText type="error">{error}</HelperText> : null}

      <Button
        mode="contained"
        onPress={handleSubmit}
        disabled={!isValid || submitting}
        loading={submitting}
      >
        {submitLabel}
      </Button>
    </View>
  );
}
