import { TasksCollection } from "@/domain/task/collections/task.collection";
import type { UpdateTaskInput } from "@/domain/task/types/task.types";
import { useTransactionTracking } from "@/lib/tanstack-db/useTransactionTracking";

export function useUpdateTask() {
  const { storeTransaction, isSubmitting, lastError } = useTransactionTracking();

  const updateTask = (id: number, input: UpdateTaskInput): void => {
    const tx = TasksCollection.update(id, (draft) => {
      if (input.name !== undefined) {
        draft.name = input.name.trim();
      }
      if (input.status !== undefined) {
        draft.status = input.status;
      }
    });
    storeTransaction(tx);
  };

  return { updateTask, isSubmitting, lastError };
}
