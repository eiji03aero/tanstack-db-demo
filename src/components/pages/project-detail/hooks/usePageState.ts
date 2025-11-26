import { eq, useLiveQuery } from "@tanstack/react-db";

import {
  type PageStateType,
  ProjectDetailStateCollection,
} from "@/components/pages/project-detail/collections/ProjectDetailStateCollection";
import type { Task } from "@/domain/task";

export function usePageState() {
  const { data } = useLiveQuery((q) =>
    q.from({ state: ProjectDetailStateCollection }).where(({ state }) => eq(state.id, "page-state")),
  );
  const state = data[0] as PageStateType;

  // タスク作成モーダルを開く
  const openCreateModal = () => {
    ProjectDetailStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isTaskModalOpen = true;
      (draft as PageStateType).taskModalMode = "create";
      (draft as PageStateType).editingTask = null;
    });
  };

  // タスク編集モーダルを開く
  const openEditModal = (task: Task) => {
    ProjectDetailStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isTaskModalOpen = true;
      (draft as PageStateType).taskModalMode = "edit";
      (draft as PageStateType).editingTask = task;
    });
  };

  // モーダルを閉じる
  const closeTaskModal = () => {
    ProjectDetailStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isTaskModalOpen = false;
      (draft as PageStateType).editingTask = null;
    });
  };

  // チェックボックス選択管理
  const toggleTaskSelection = (taskId: number) => {
    ProjectDetailStateCollection.update("page-state", (draft) => {
      const d = draft as PageStateType;
      const idx = d.selectedTaskIds.indexOf(taskId);
      if (idx >= 0) {
        d.selectedTaskIds.splice(idx, 1);
      } else {
        d.selectedTaskIds.push(taskId);
      }
    });
  };

  const selectAllTasks = (taskIds: number[]) => {
    ProjectDetailStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).selectedTaskIds = [...taskIds];
    });
  };

  const clearTaskSelection = () => {
    ProjectDetailStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).selectedTaskIds = [];
    });
  };

  return {
    state,
    openCreateModal,
    openEditModal,
    closeTaskModal,
    toggleTaskSelection,
    selectAllTasks,
    clearTaskSelection,
  };
}
