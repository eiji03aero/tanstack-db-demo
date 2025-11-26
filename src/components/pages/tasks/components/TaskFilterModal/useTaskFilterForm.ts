import { useForm } from "@tanstack/react-form";
import { useEffect } from "react";

import {
  defaultFilterState,
  type FilterStateType,
} from "@/components/pages/tasks/collections/TasksPageStateCollection";

type Params = {
  isOpen: boolean;
  initialValues: FilterStateType;
  onSubmit: (values: FilterStateType) => void;
};

export function useTaskFilterForm({ isOpen, initialValues, onSubmit }: Params) {
  const form = useForm({
    defaultValues: initialValues,
    onSubmit: ({ value }) => {
      onSubmit(value);
    },
  });

  // モーダルが開いたときに初期値でリセット
  useEffect(() => {
    if (isOpen) {
      form.reset(initialValues);
    }
  }, [isOpen, initialValues, form]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  };

  const handleReset = () => {
    form.reset(defaultFilterState);
  };

  return { form, handleSubmit, handleReset };
}
