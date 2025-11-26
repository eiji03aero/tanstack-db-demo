import { ProjectsCollection } from "@/domain/project/collections/project.collection";
import type { CreateProjectInput } from "@/domain/project/types/project.types";
import { useTransactionTracking } from "@/lib/tanstack-db/useTransactionTracking";

export function useCreateProject() {
  const { storeTransaction, isSubmitting, lastError } = useTransactionTracking();

  const createProject = (input: CreateProjectInput): void => {
    const tx = ProjectsCollection.insert({
      id: 0, // サーバー側で自動採番
      name: input.name.trim(),
      created_at: "", // サーバー側で設定
    });
    storeTransaction(tx);
  };

  return { createProject, isSubmitting, lastError };
}
