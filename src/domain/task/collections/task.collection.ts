import { queryCollectionOptions } from "@tanstack/query-db-collection";
import { createCollection } from "@tanstack/react-db";
import { type Task, TaskSchema } from "@/domain/task/schemas/task.schema";
import { queryClient } from "@/lib/tanstack-query/client";

// タスクコレクション
export const TasksCollection = createCollection(
  queryCollectionOptions({
    queryKey: ["tasks"],
    queryFn: async () => {
      const response = await fetch("/api/tasks");
      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }
      const data = (await response.json()) as Task[];
      return data;
    },
    getKey: (task) => task.id,
    schema: TaskSchema,
    queryClient,
    onInsert: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map(async (m) => {
          const response = await fetch("/api/tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              project_id: m.modified.project_id,
              name: m.modified.name,
              status: m.modified.status,
            }),
          });
          if (!response.ok) {
            throw new Error("Failed to insert task");
          }
          return await response.json();
        }),
      );
    },
    onUpdate: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map(async (m) => {
          const response = await fetch(`/api/tasks/${m.original.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: m.modified.name,
              status: m.modified.status,
            }),
          });
          if (!response.ok) {
            throw new Error("Failed to update task");
          }
          return await response.json();
        }),
      );
    },
    onDelete: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map(async (m) => {
          const response = await fetch(`/api/tasks/${m.original.id}`, {
            method: "DELETE",
          });
          if (!response.ok) {
            throw new Error("Failed to delete task");
          }
          return await response.json();
        }),
      );
    },
  }),
);
