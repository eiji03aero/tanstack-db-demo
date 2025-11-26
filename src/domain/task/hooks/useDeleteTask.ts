import { TasksCollection } from "@/domain/task/collections/task.collection";
import { useTransactionTracking } from "@/lib/tanstack-db/useTransactionTracking";

export function useDeleteTask() {
  const { storeTransaction, isSubmitting, lastError } = useTransactionTracking();

  const deleteTask = (id: number): void => {
    const tx = TasksCollection.delete(id);
    storeTransaction(tx);
  };

  return { deleteTask, isSubmitting, lastError };
}
