import { ProjectsCollection } from "@/domain/project/collections/project.collection";
import { useTransactionTracking } from "@/lib/tanstack-db/useTransactionTracking";

export function useDeleteProject() {
  const { storeTransaction, isSubmitting, lastError } = useTransactionTracking();

  const deleteProject = (id: number): void => {
    const tx = ProjectsCollection.delete(id);
    storeTransaction(tx);
  };

  return { deleteProject, isSubmitting, lastError };
}
