import { queryCollectionOptions } from "@tanstack/query-db-collection";
import { createCollection } from "@tanstack/react-db";
import { type UserTask, UserTaskSchema } from "@/domain/task/schemas/user-task.schema";
import { queryClient } from "@/lib/tanstack-query/client";

// ユーザータスクコレクション（タスク-ユーザー中間テーブル）
export const UserTasksCollection = createCollection(
  queryCollectionOptions({
    queryKey: ["user-tasks"],
    queryFn: async () => {
      const response = await fetch("/api/user-tasks");
      if (!response.ok) {
        throw new Error("Failed to fetch user tasks");
      }
      const data = (await response.json()) as UserTask[];
      return data;
    },
    getKey: (userTask) => userTask.id,
    schema: UserTaskSchema,
    queryClient,
    onInsert: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map(async (m) => {
          const response = await fetch("/api/user-tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              task_id: m.modified.task_id,
              user_id: m.modified.user_id,
            }),
          });
          if (!response.ok) {
            throw new Error("Failed to insert user task");
          }
          return await response.json();
        }),
      );
    },
    onDelete: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map(async (m) => {
          const response = await fetch(`/api/user-tasks/${m.original.id}`, {
            method: "DELETE",
          });
          if (!response.ok) {
            throw new Error("Failed to delete user task");
          }
          return await response.json();
        }),
      );
    },
  }),
);
