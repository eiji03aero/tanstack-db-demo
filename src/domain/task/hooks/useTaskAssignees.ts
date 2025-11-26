import { eq, useLiveQuery } from "@tanstack/react-db";

import { UserTasksCollection } from "@/domain/task/collections/user-task.collection";
import { UsersCollection } from "@/domain/user/collections/user.collection";

type UseTaskAssigneesParams = {
  taskIds: number[];
};

type UseTaskAssigneesReturn = {
  assigneesByTaskId: Map<number, string[]>;
  isLoading: boolean;
};

export function useTaskAssignees({ taskIds }: UseTaskAssigneesParams): UseTaskAssigneesReturn {
  const { data: assignments, isLoading } = useLiveQuery((q) =>
    q
      .from({ userTask: UserTasksCollection })
      .innerJoin({ user: UsersCollection }, ({ userTask, user }) => eq(userTask.user_id, user.id))
      .select(({ userTask, user }) => ({
        task_id: userTask.task_id,
        user_id: userTask.user_id,
        user_name: user.name,
      })),
  );

  // taskId -> userName[] のマップを作成
  const assigneesByTaskId = new Map<number, string[]>();

  if (assignments) {
    for (const assignment of assignments) {
      if (taskIds.includes(assignment.task_id)) {
        const current = assigneesByTaskId.get(assignment.task_id) ?? [];
        current.push(assignment.user_name);
        assigneesByTaskId.set(assignment.task_id, current);
      }
    }
  }

  return {
    assigneesByTaskId,
    isLoading,
  };
}
