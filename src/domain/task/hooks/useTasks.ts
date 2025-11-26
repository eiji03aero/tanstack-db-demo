import { useLiveQuery } from "@tanstack/react-db";

import { TasksCollection } from "@/domain/task/collections/task.collection";

export function useTasks() {
  // リアルタイムでタスク一覧を取得
  const { data: tasks } = useLiveQuery((q) => q.from({ task: TasksCollection }));

  return {
    tasks,
  };
}
