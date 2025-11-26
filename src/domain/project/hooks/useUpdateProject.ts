import { ProjectsCollection } from "@/domain/project/collections/project.collection";
import type { UpdateProjectInput } from "@/domain/project/types/project.types";
import { useTransactionTracking } from "@/lib/tanstack-db/useTransactionTracking";

export function useUpdateProject() {
  const { storeTransaction, isSubmitting, lastError } = useTransactionTracking();

  const updateProject = (id: number, input: UpdateProjectInput): void => {
    const tx = ProjectsCollection.update(id, (draft) => {
      draft.name = input.name.trim();
    });
    storeTransaction(tx);
  };

  return { updateProject, isSubmitting, lastError };
}
