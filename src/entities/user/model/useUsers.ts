// src/entities/user/model/useUser.ts
import { eq } from "drizzle-orm";
import { useDatabase } from "@shared/db/DatabaseProvider";
import {
  tasks,
  users,
  UserWithTasks,
  type NewUser,
  type User,
} from "@shared/db/schema";

export function useUsers() {
  const db = useDatabase();

  return {
    async findAll(): Promise<User[]> {
      return await db.select().from(users);
    },

    async findById(id: number): Promise<User | undefined> {
      return db.select().from(users).where(eq(users.id, id)).get();
    },

    async findByIdWithTasks(id: number): Promise<UserWithTasks | undefined> {
      return await db.query.users.findFirst({
        where: eq(users.id, id),
        with: {
          tasks: true,
        },
      });
    },

    async create(
      data: Omit<NewUser, "id" | "createdAt" | "updatedAt">
    ): Promise<void> {
      await db.insert(users).values(data);
    },

    async update(id: number, patch: Partial<NewUser>): Promise<void> {
      await db.update(users).set(patch).where(eq(users.id, id));
    },

    async remove(id: number): Promise<void> {
      await db.delete(users).where(eq(users.id, id));
    },
  };
}
