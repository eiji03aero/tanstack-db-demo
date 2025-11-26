import { eq, useLiveQuery } from "@tanstack/react-db";

import { UserTasksCollection } from "@/domain/task/collections/user-task.collection";
import type { UserTask } from "@/domain/task/schemas/user-task.schema";

type UseTaskAssignReturn = {
  assignedUserIds: number[];
  userTasks: UserTask[];
  isLoading: boolean;
  assignUser: (userId: number) => void;
  unassignUser: (userId: number) => void;
  setAssignedUsers: (userIds: number[]) => void;
};

type UseTaskAssignParams = {
  taskId: number;
};

export function useTaskAssign({ taskId }: UseTaskAssignParams): UseTaskAssignReturn {
  const { data: userTasks, isLoading } = useLiveQuery((q) =>
    q
      .from({ userTask: UserTasksCollection })
      .where(({ userTask }) => eq(userTask.task_id, taskId))
      .select(({ userTask }) => ({
        id: userTask.id,
        task_id: userTask.task_id,
        user_id: userTask.user_id,
        created_at: userTask.created_at,
      })),
  );

  const assignedUserIds = userTasks?.map((ut) => ut.user_id) ?? [];

  const assignUser = (userId: number) => {
    // 既にアサインされている場合は何もしない
    if (assignedUserIds.includes(userId)) {
      return;
    }

    UserTasksCollection.insert({
      id: Date.now(), // 仮IDとしてタイムスタンプを使用（サーバーで上書きされる）
      task_id: taskId,
      user_id: userId,
      created_at: new Date().toISOString().slice(0, 16).replace("T", " "),
    });
  };

  const unassignUser = (userId: number) => {
    const userTask = userTasks?.find((ut) => ut.user_id === userId);
    if (userTask) {
      UserTasksCollection.delete(userTask.id);
    }
  };

  const setAssignedUsers = (userIds: number[]) => {
    const currentUserIds = assignedUserIds;

    // 追加するユーザー
    const toAdd = userIds.filter((id) => !currentUserIds.includes(id));
    // 削除するユーザー
    const toRemove = currentUserIds.filter((id) => !userIds.includes(id));

    // 追加
    for (const userId of toAdd) {
      assignUser(userId);
    }

    // 削除
    for (const userId of toRemove) {
      unassignUser(userId);
    }
  };

  return {
    assignedUserIds,
    userTasks: userTasks ?? [],
    isLoading,
    assignUser,
    unassignUser,
    setAssignedUsers,
  };
}
