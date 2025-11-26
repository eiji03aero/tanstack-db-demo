import { useForm } from "@tanstack/react-form";
import { useEffect, useRef } from "react";

import type { Project } from "@/domain/project";
import { useUpdateProject } from "@/domain/project";

type Params = {
  project: Project;
};

export function useProjectDetailForm({ project }: Params) {
  const { updateProject, isSubmitting, lastError } = useUpdateProject();
  const initializedRef = useRef(false);

  const form = useForm({
    defaultValues: {
      name: project.name,
    },
    onSubmit: ({ value }) => {
      updateProject(project.id, { name: value.name.trim() });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  };

  // projectが変更されたときにフォームをリセット
  useEffect(() => {
    // 初回レンダリング時はスキップ（defaultValuesで設定済み）
    if (!initializedRef.current) {
      initializedRef.current = true;
      return;
    }
    form.reset({ name: project.name });
  }, [project.name, form]);

  return {
    form,
    handleSubmit,
    isSubmitting,
    lastError,
  };
}
