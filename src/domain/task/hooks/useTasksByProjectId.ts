import { eq, useLiveQuery } from "@tanstack/react-db";

import { TasksCollection } from "@/domain/task/collections/task.collection";

export function useTasksByProjectId(projectId: number) {
  // プロジェクトIDでフィルタしたタスク一覧をリアルタイムで取得
  const { data: tasks } = useLiveQuery((q) =>
    q.from({ task: TasksCollection }).where(({ task }) => eq(task.project_id, projectId)),
  );

  return {
    tasks: tasks ?? [],
  };
}
