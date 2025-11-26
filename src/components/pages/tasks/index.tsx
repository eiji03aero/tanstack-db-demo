import { Filter, Plus, Search, Trash2 } from "lucide-react";
import { useState } from "react";

import { TaskFilterModal } from "@/components/pages/tasks/components/TaskFilterModal";
import { usePageState } from "@/components/pages/tasks/hooks/usePageState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TaskFormModal, TaskTable, useDeleteTask, useTaskTable } from "@/domain/task";

export function TasksPage() {
  const {
    state,
    openCreateModal,
    openEditModal,
    closeTaskModal,
    toggleTaskSelection,
    selectAllTasks,
    clearTaskSelection,
    openFilterModal,
    closeFilterModal,
    applyFilter,
    updateKeyword,
  } = usePageState();

  // フィルタ状態をuseTaskTableに渡す
  const { rows } = useTaskTable({
    projectIds: state.filterState.projectIds,
    statuses: state.filterState.statuses,
    assigneeIds: state.filterState.assigneeIds,
    keyword: state.filterState.keyword,
  });

  const { deleteTask } = useDeleteTask();

  // キーワード入力のローカル状態
  const [keywordInput, setKeywordInput] = useState(state.filterState.keyword);

  const handleDelete = (taskId: number) => {
    deleteTask(taskId);
  };

  const handleBulkDelete = () => {
    for (const id of state.selectedTaskIds) {
      deleteTask(id);
    }
    clearTaskSelection();
  };

  const handleKeywordSearch = () => {
    updateKeyword(keywordInput);
  };

  const handleKeywordKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleKeywordSearch();
    }
  };

  const handleFilterSubmit = (values: typeof state.filterState) => {
    applyFilter(values);
    closeFilterModal();
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">タスク一覧</h1>
        <div className="flex gap-2 items-center">
          {/* キーワード検索 */}
          <div className="flex gap-1">
            <Input
              placeholder="キーワード検索..."
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              onKeyDown={handleKeywordKeyDown}
              className="w-48"
            />
            <Button variant="outline" size="sm" onClick={handleKeywordSearch}>
              <Search className="h-4 w-4" />
            </Button>
          </div>

          {/* 絞り込みボタン */}
          <Button variant="outline" size="sm" onClick={openFilterModal}>
            <Filter className="h-4 w-4 mr-2" />
            絞り込み
          </Button>

          {state.selectedTaskIds.length > 0 && (
            <Button variant="destructive" size="sm" onClick={handleBulkDelete}>
              <Trash2 className="h-4 w-4 mr-2" />
              選択削除 ({state.selectedTaskIds.length})
            </Button>
          )}
          <Button onClick={openCreateModal}>
            <Plus className="h-4 w-4 mr-2" />
            新規タスク
          </Button>
        </div>
      </div>

      <TaskTable
        rows={rows}
        selectedTaskIds={state.selectedTaskIds}
        onToggleSelection={toggleTaskSelection}
        onSelectAll={selectAllTasks}
        onClearSelection={clearTaskSelection}
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {/* Create/Editモーダル（modeで切り替え） */}
      {state.taskModalMode === "create" ? (
        <TaskFormModal mode="create" open={state.isTaskModalOpen} onClose={closeTaskModal} />
      ) : state.editingTask ? (
        <TaskFormModal
          mode="edit"
          open={state.isTaskModalOpen}
          onClose={closeTaskModal}
          initialValues={{ projectId: state.editingTask.project_id }}
          task={state.editingTask}
        />
      ) : null}

      {/* 絞り込みモーダル */}
      <TaskFilterModal
        open={state.isFilterModalOpen}
        onClose={closeFilterModal}
        initialValues={state.filterState}
        onSubmit={handleFilterSubmit}
      />
    </div>
  );
}
