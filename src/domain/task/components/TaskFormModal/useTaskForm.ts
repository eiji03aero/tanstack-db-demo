import { useForm } from "@tanstack/react-form";
import { useEffect } from "react";

import { useCreateTask } from "@/domain/task/hooks/useCreateTask";
import { useUpdateTask } from "@/domain/task/hooks/useUpdateTask";
import type { Task, TaskStatus } from "@/domain/task/schemas/task.schema";

export type TaskFormValues = {
  name?: string;
  status?: TaskStatus;
  projectId?: number;
};

type Params = {
  isOpen: boolean;
  onClose: () => void;
  initialValues?: TaskFormValues;
  mode: "create" | "edit";
  task?: Task;
};

export function useTaskForm({ isOpen, onClose, initialValues, mode, task }: Params) {
  const { createTask, isSubmitting: isCreating, lastError: createError } = useCreateTask();
  const { updateTask, isSubmitting: isUpdating, lastError: updateError } = useUpdateTask();

  const isSubmitting = isCreating || isUpdating;
  const lastError = createError || updateError;

  const form = useForm({
    defaultValues: {
      name: task?.name ?? initialValues?.name ?? "",
      status: (task?.status ?? initialValues?.status ?? "todo") as TaskStatus,
      projectId: task?.project_id ?? initialValues?.projectId ?? 0,
    },
    onSubmit: ({ value }) => {
      if (mode === "create") {
        createTask(value.projectId, { name: value.name.trim(), status: value.status });
      } else if (task) {
        updateTask(task.id, { name: value.name.trim(), status: value.status });
      }
      form.reset();
      onClose();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  };

  // モーダルが開いたときにフォームをリセット
  useEffect(() => {
    if (isOpen) {
      form.reset({
        name: task?.name ?? initialValues?.name ?? "",
        status: task?.status ?? initialValues?.status ?? "todo",
        projectId: task?.project_id ?? initialValues?.projectId ?? 0,
      });
    }
  }, [isOpen, task, initialValues, form]);

  return {
    form,
    handleSubmit,
    isSubmitting,
    lastError,
  };
}
