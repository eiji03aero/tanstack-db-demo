import { TasksCollection } from "@/domain/task/collections/task.collection";
import type { CreateTaskInput } from "@/domain/task/types/task.types";
import { useTransactionTracking } from "@/lib/tanstack-db/useTransactionTracking";

export function useCreateTask() {
  const { storeTransaction, isSubmitting, lastError } = useTransactionTracking();

  const createTask = (projectId: number, input: CreateTaskInput): void => {
    const tx = TasksCollection.insert({
      id: 0, // サーバー側で自動採番
      project_id: projectId,
      name: input.name.trim(),
      status: input.status ?? "todo",
      created_at: "", // サーバー側で設定
    });
    storeTransaction(tx);
  };

  return { createTask, isSubmitting, lastError };
}
