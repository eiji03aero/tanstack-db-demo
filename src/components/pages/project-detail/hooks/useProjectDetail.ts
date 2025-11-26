import { useParams } from "@tanstack/react-router";

import { useProjectById } from "@/domain/project";

export function useProjectDetail() {
  const { id } = useParams({ from: "/projects/$id" });
  const projectId = Number(id);

  // IDでプロジェクトを取得
  const { project, isLoading } = useProjectById(projectId);

  return {
    project,
    projectId,
    isLoading,
  };
}
