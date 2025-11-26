import { useForm } from "@tanstack/react-form";
import { useEffect } from "react";

import { useCreateProject } from "@/domain/project";

type Params = {
  isOpen: boolean;
  onClose: () => void;
};

export function useProjectCreateForm({ isOpen, onClose }: Params) {
  const { createProject, isSubmitting, lastError } = useCreateProject();

  const form = useForm({
    defaultValues: {
      name: "",
    },
    onSubmit: ({ value }) => {
      createProject({ name: value.name });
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
      form.reset();
    }
  }, [isOpen, form]);

  return {
    form,
    handleSubmit,
    isSubmitting,
    lastError,
  };
}
