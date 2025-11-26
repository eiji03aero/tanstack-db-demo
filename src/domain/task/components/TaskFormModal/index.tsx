import { useId } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useProjects } from "@/domain/project/hooks/useProjects";
import { TaskUserSelect } from "@/domain/task/components/TaskUserSelect";
import type { Task, TaskStatus } from "@/domain/task/schemas/task.schema";
import { type TaskFormValues, useTaskForm } from "./useTaskForm";

// モード判定のためのProps設計
type TaskFormModalProps = {
  open: boolean;
  onClose: () => void;
  initialValues?: TaskFormValues;
} & ({ mode: "create"; task?: never } | { mode: "edit"; task: Task });

export function TaskFormModal(props: TaskFormModalProps) {
  const { open, onClose, initialValues, mode } = props;
  const task = mode === "edit" ? props.task : undefined;
  const nameId = useId();
  const statusId = useId();
  const projectSelectId = useId();

  const { projects } = useProjects();
  const isProjectFixed = initialValues?.projectId !== undefined;

  const { form, handleSubmit, isSubmitting, lastError } = useTaskForm({
    isOpen: open,
    onClose,
    initialValues,
    mode,
    task,
  });

  const title = mode === "create" ? "新規タスク作成" : "タスク編集";
  const description = mode === "create" ? "新しいタスクの情報を入力してください。" : "タスクの情報を編集してください。";
  const submitLabel = mode === "create" ? "作成" : "保存";
  const submittingLabel = mode === "create" ? "作成中..." : "保存中...";

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          {lastError && (
            <Alert variant="destructive" className="mb-4">
              <AlertTitle>エラー</AlertTitle>
              <AlertDescription>{lastError.message}</AlertDescription>
            </Alert>
          )}
          <div className="grid gap-4 py-4">
            {/* プロジェクトフィールド */}
            <div className="grid gap-2">
              <form.Field name="projectId">
                {(field) => (
                  <>
                    <Label htmlFor={projectSelectId}>プロジェクト</Label>
                    <Select
                      value={String(field.state.value)}
                      onValueChange={(value) => field.handleChange(Number(value))}
                      disabled={isSubmitting || isProjectFixed}
                    >
                      <SelectTrigger id={projectSelectId} className="w-full">
                        <SelectValue placeholder="プロジェクトを選択" />
                      </SelectTrigger>
                      <SelectContent>
                        {projects?.map((project) => (
                          <SelectItem key={project.id} value={String(project.id)}>
                            {project.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </>
                )}
              </form.Field>
            </div>
            {/* タスク名フィールド */}
            <div className="grid gap-2">
              <form.Field name="name">
                {(field) => (
                  <>
                    <Label htmlFor={nameId}>タスク名</Label>
                    <Input
                      id={nameId}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      placeholder="タスク名を入力"
                      disabled={isSubmitting}
                    />
                  </>
                )}
              </form.Field>
            </div>
            {/* ステータスフィールド */}
            <div className="grid gap-2">
              <form.Field name="status">
                {(field) => (
                  <>
                    <Label htmlFor={statusId}>ステータス</Label>
                    <Select
                      value={field.state.value}
                      onValueChange={(value) => field.handleChange(value as TaskStatus)}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger id={statusId} className="w-full">
                        <SelectValue placeholder="ステータスを選択" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todo">未着手</SelectItem>
                        <SelectItem value="in_progress">進行中</SelectItem>
                        <SelectItem value="done">完了</SelectItem>
                      </SelectContent>
                    </Select>
                  </>
                )}
              </form.Field>
            </div>
            {/* 担当者フィールド（編集モードのみ） */}
            {mode === "edit" && task && (
              <div className="grid gap-2">
                <Label>担当者</Label>
                <TaskUserSelect taskId={task.id} projectId={task.project_id} disabled={isSubmitting} />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onClose()} disabled={isSubmitting}>
              キャンセル
            </Button>
            <form.Subscribe selector={(state) => state.values.name}>
              {(name) => (
                <Button type="submit" disabled={!name.trim() || isSubmitting}>
                  {isSubmitting ? submittingLabel : submitLabel}
                </Button>
              )}
            </form.Subscribe>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
