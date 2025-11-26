import { eq, inArray, like, useLiveQuery } from "@tanstack/react-db";

import { ProjectsCollection } from "@/domain/project/collections/project.collection";
import type { Project } from "@/domain/project/schemas/project.schema";
import { TasksCollection } from "@/domain/task/collections/task.collection";
import { UserTasksCollection } from "@/domain/task/collections/user-task.collection";
import type { Task, TaskStatus } from "@/domain/task/schemas/task.schema";
import { UsersCollection } from "@/domain/user/collections/user.collection";
import type { User } from "@/domain/user/schemas/user.schema";

// 非表示可能な列の型
export type TaskTableColumn = "projectName";

// フックのパラメータ
type UseTaskTableParams = {
  projectIds?: number[]; // 複数プロジェクトでフィルタリング
  statuses?: TaskStatus[]; // 複数ステータスでフィルタリング
  assigneeIds?: number[]; // 複数担当者でフィルタリング
  keyword?: string; // キーワード検索
  hideColumns?: TaskTableColumn[]; // 非表示にする列
};

// テーブル行のデータ型
export type TaskTableRow = {
  task: Task;
  project: Project;
  assignees: User[];
};

// フックの戻り値
type UseTaskTableReturn = {
  rows: TaskTableRow[];
  isLoading: boolean;
  hideColumns: TaskTableColumn[];
};

export function useTaskTable({
  projectIds = [],
  statuses = [],
  assigneeIds = [],
  keyword = "",
  hideColumns = [],
}: UseTaskTableParams = {}): UseTaskTableReturn {
  const taskDataDeps = [projectIds, statuses, assigneeIds, keyword];
  const { data: taskData, isLoading: isTaskLoading } = useLiveQuery((q) => {
    let taskQuery = q
      .from({ task: TasksCollection })
      .innerJoin({ project: ProjectsCollection }, ({ task, project }) => eq(task.project_id, project.id));

    if (keyword.trim()) {
      taskQuery = taskQuery.where(({ task }) => like(task.name, `%${keyword}%`));
    }

    if (projectIds.length > 0) {
      taskQuery = taskQuery.where(({ task }) => inArray(task.project_id, projectIds));
    }

    if (statuses.length > 0) {
      taskQuery = taskQuery.where(({ task }) => inArray(task.status, statuses));
    }

    if (assigneeIds.length > 0) {
      const assigneeQuery = q
        .from({ userTask: UserTasksCollection })
        .where(({ userTask }) => inArray(userTask.user_id, assigneeIds))
        .select(({ userTask }) => ({ task_id: userTask.task_id }))
        .distinct();
      taskQuery = taskQuery.innerJoin({ filteredUserTask: assigneeQuery }, ({ task, filteredUserTask }) =>
        eq(task.id, filteredUserTask.task_id),
      );
    }

    return taskQuery.select(({ task, project }) => ({
      task,
      project,
    }));
  }, taskDataDeps);

  const { data: usersData, isLoading: isUsersLoading } = useLiveQuery((q) => q.from({ user: UsersCollection }));

  const { data: userTasksData, isLoading: isUserTasksLoading } = useLiveQuery((q) =>
    q.from({ userTask: UserTasksCollection }),
  );

  // TaskTableRow の配列を作成
  const rows: TaskTableRow[] = (taskData ?? []).map((item) => {
    // userTasksからこのタスクに紐づくuser_idを取得
    const taskUserIds = (userTasksData ?? []).filter((ut) => ut.task_id === item.task.id).map((ut) => ut.user_id);

    // usersからassigneesをfilter
    const assignees = (usersData ?? []).filter((u) => taskUserIds.includes(u.id));

    return {
      task: item.task,
      project: item.project,
      assignees,
    };
  });

  return {
    rows,
    isLoading: isTaskLoading || isUsersLoading || isUserTasksLoading,
    hideColumns,
  };
}
