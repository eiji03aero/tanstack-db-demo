import type { FilterStateType } from "@/components/pages/tasks/collections/TasksPageStateCollection";
import { useTaskFilterForm } from "@/components/pages/tasks/components/TaskFilterModal/useTaskFilterForm";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { MultiSelect } from "@/components/ui/multi-select";
import { useProjects } from "@/domain/project";
import { type TaskStatus, TaskStatusLabels } from "@/domain/task";
import { useUsers } from "@/domain/user";

type Props = {
  open: boolean;
  onClose: () => void;
  initialValues: FilterStateType;
  onSubmit: (values: FilterStateType) => void;
};

export function TaskFilterModal({ open, onClose, initialValues, onSubmit }: Props) {
  const { projects } = useProjects();
  const { users } = useUsers();

  const { form, handleSubmit, handleReset } = useTaskFilterForm({
    isOpen: open,
    initialValues,
    onSubmit,
  });

  // プロジェクト選択肢
  const projectOptions =
    projects?.map((p) => ({
      value: String(p.id),
      label: p.name,
    })) ?? [];

  // ステータス選択肢
  const statusOptions: { value: TaskStatus; label: string }[] = [
    { value: "todo", label: TaskStatusLabels.todo },
    { value: "in_progress", label: TaskStatusLabels.in_progress },
    { value: "done", label: TaskStatusLabels.done },
  ];

  // 担当者選択肢
  const userOptions =
    users?.map((u) => ({
      value: String(u.id),
      label: u.name,
    })) ?? [];

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>絞り込み検索</DialogTitle>
          <DialogDescription>検索条件を設定してください。</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            {/* プロジェクト選択 */}
            <form.Field name="projectIds">
              {(field) => (
                <div className="grid gap-2">
                  <Label>プロジェクト</Label>
                  <MultiSelect
                    options={projectOptions}
                    value={field.state.value.map(String)}
                    onChange={(values) => field.handleChange(values.map(Number))}
                    placeholder="プロジェクトを選択..."
                    searchPlaceholder="プロジェクトを検索..."
                    emptyMessage="プロジェクトが見つかりません"
                  />
                </div>
              )}
            </form.Field>

            {/* ステータス選択 */}
            <form.Field name="statuses">
              {(field) => (
                <div className="grid gap-2">
                  <Label>ステータス</Label>
                  <MultiSelect
                    options={statusOptions}
                    value={field.state.value}
                    onChange={(values) => field.handleChange(values as TaskStatus[])}
                    placeholder="ステータスを選択..."
                    searchPlaceholder="ステータスを検索..."
                    emptyMessage="ステータスが見つかりません"
                  />
                </div>
              )}
            </form.Field>

            {/* 担当者選択 */}
            <form.Field name="assigneeIds">
              {(field) => (
                <div className="grid gap-2">
                  <Label>担当者</Label>
                  <MultiSelect
                    options={userOptions}
                    value={field.state.value.map(String)}
                    onChange={(values) => field.handleChange(values.map(Number))}
                    placeholder="担当者を選択..."
                    searchPlaceholder="担当者を検索..."
                    emptyMessage="担当者が見つかりません"
                  />
                </div>
              )}
            </form.Field>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleReset}>
              リセット
            </Button>
            <Button type="submit">検索</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
