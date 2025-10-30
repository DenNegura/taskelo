// src/entities/task/model/useTask.ts
import { eq } from "drizzle-orm";
import { useDatabase } from "@shared/db/DatabaseProvider";
import { tasks, TaskWithUser, type NewTask, type Task } from "@shared/db/schema";
import * as SQLite from "expo-sqlite";

export function useTasks() {
  const db = useDatabase();

  return {
    async findAll(): Promise<Task[]> {
      return db.select().from(tasks);
    },

    async findAllWithUser(): Promise<TaskWithUser[]> {
      return await db.query.tasks.findMany({
        with: {
          user: true,
        }
      });
    },

    async findById(id: number): Promise<Task | undefined> {
      return db.select().from(tasks).where(eq(tasks.id, id)).get();
    },

    async findByUser(userId: number): Promise<Task[]> {
      return db.select().from(tasks).where(eq(tasks.userId, userId));
    },

    async create(
      data: Omit<NewTask, "id" | "createdAt" | "updatedAt">
    ): Promise<void> {
      await db.insert(tasks).values(data);
    },

    async update(id: number, patch: Partial<NewTask>): Promise<void> {
      await db.update(tasks).set(patch).where(eq(tasks.id, id));
    },

    async remove(id: number): Promise<void> {
      await db.delete(tasks).where(eq(tasks.id, id));
    },

    listen(callback: () => void) {
      SQLite.addDatabaseChangeListener((e) => {
        if (e.tableName === 'tasks') {
          callback();
        }
      })
    }
  };
}
