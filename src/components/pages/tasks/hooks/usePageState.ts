import { eq, useLiveQuery } from "@tanstack/react-db";

import {
  type FilterStateType,
  type PageStateType,
  TasksPageStateCollection,
} from "@/components/pages/tasks/collections/TasksPageStateCollection";
import type { Task } from "@/domain/task";

export function usePageState() {
  const { data } = useLiveQuery((q) =>
    q.from({ state: TasksPageStateCollection }).where(({ state }) => eq(state.id, "page-state")),
  );
  const state = data[0] as PageStateType;

  // タスク作成モーダルを開く
  const openCreateModal = () => {
    TasksPageStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isTaskModalOpen = true;
      (draft as PageStateType).taskModalMode = "create";
      (draft as PageStateType).editingTask = null;
    });
  };

  // タスク編集モーダルを開く
  const openEditModal = (task: Task) => {
    TasksPageStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isTaskModalOpen = true;
      (draft as PageStateType).taskModalMode = "edit";
      (draft as PageStateType).editingTask = task;
    });
  };

  // モーダルを閉じる
  const closeTaskModal = () => {
    TasksPageStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isTaskModalOpen = false;
      (draft as PageStateType).editingTask = null;
    });
  };

  // チェックボックス選択管理
  const toggleTaskSelection = (taskId: number) => {
    TasksPageStateCollection.update("page-state", (draft) => {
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
    TasksPageStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).selectedTaskIds = [...taskIds];
    });
  };

  const clearTaskSelection = () => {
    TasksPageStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).selectedTaskIds = [];
    });
  };

  // フィルタモーダルを開く
  const openFilterModal = () => {
    TasksPageStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isFilterModalOpen = true;
    });
  };

  // フィルタモーダルを閉じる
  const closeFilterModal = () => {
    TasksPageStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isFilterModalOpen = false;
    });
  };

  // フィルタを適用（モーダルのsubmit callbackから呼ばれる）
  const applyFilter = (filterValues: FilterStateType) => {
    TasksPageStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).filterState = filterValues;
    });
  };

  // キーワードを直接更新（CardHeaderからの操作用）
  const updateKeyword = (keyword: string) => {
    TasksPageStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).filterState.keyword = keyword;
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
    // フィルタ関連
    openFilterModal,
    closeFilterModal,
    applyFilter,
    updateKeyword,
  };
}
