import { Plus, Trash2 } from "lucide-react";

import { usePageState } from "@/components/pages/project-detail/hooks/usePageState";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TaskFormModal, TaskTable, useDeleteTask, useTaskTable } from "@/domain/task";

interface TaskSectionProps {
  projectId: number;
}

export function TaskSection({ projectId }: TaskSectionProps) {
  const { rows } = useTaskTable({ projectIds: [projectId], hideColumns: ["projectName"] });
  const { deleteTask } = useDeleteTask();
  const {
    state,
    openCreateModal,
    openEditModal,
    closeTaskModal,
    toggleTaskSelection,
    selectAllTasks,
    clearTaskSelection,
  } = usePageState();

  const handleDelete = (taskId: number) => {
    deleteTask(taskId);
  };

  const handleBulkDelete = () => {
    for (const id of state.selectedTaskIds) {
      deleteTask(id);
    }
    clearTaskSelection();
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>タスク一覧</CardTitle>
          <div className="flex gap-2">
            {state.selectedTaskIds.length > 0 && (
              <Button variant="destructive" size="sm" onClick={handleBulkDelete}>
                <Trash2 className="h-4 w-4 mr-2" />
                選択削除 ({state.selectedTaskIds.length})
              </Button>
            )}
            <Button onClick={openCreateModal} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              新規タスク
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <TaskTable
          rows={rows}
          hideColumns={["projectName"]}
          selectedTaskIds={state.selectedTaskIds}
          onToggleSelection={toggleTaskSelection}
          onSelectAll={selectAllTasks}
          onClearSelection={clearTaskSelection}
          onEdit={openEditModal}
          onDelete={handleDelete}
        />
      </CardContent>

      {/* Create/Editモーダル（modeで切り替え） */}
      {state.taskModalMode === "create" ? (
        <TaskFormModal
          mode="create"
          open={state.isTaskModalOpen}
          onClose={closeTaskModal}
          initialValues={{ projectId }}
        />
      ) : state.editingTask ? (
        <TaskFormModal
          mode="edit"
          open={state.isTaskModalOpen}
          onClose={closeTaskModal}
          initialValues={{ projectId }}
          task={state.editingTask}
        />
      ) : null}
    </Card>
  );
}
