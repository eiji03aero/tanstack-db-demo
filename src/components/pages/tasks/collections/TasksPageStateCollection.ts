import { createCollection, localOnlyCollectionOptions } from "@tanstack/react-db";
import { z } from "zod";

import { TaskSchema, TaskStatusSchema } from "@/domain/task/schemas/task.schema";

// フィルタ状態のスキーマ
export const FilterStateSchema = z.object({
  projectIds: z.array(z.number()),
  statuses: z.array(TaskStatusSchema),
  assigneeIds: z.array(z.number()),
  keyword: z.string(),
});

export type FilterStateType = z.infer<typeof FilterStateSchema>;

// フィルタのデフォルト値
export const defaultFilterState: FilterStateType = {
  projectIds: [],
  statuses: [],
  assigneeIds: [],
  keyword: "",
};

export const PageState = z.object({
  id: z.literal("page-state"),
  isTaskModalOpen: z.boolean(),
  taskModalMode: z.enum(["create", "edit"]),
  editingTask: TaskSchema.nullable(),
  selectedTaskIds: z.array(z.number()),
  // フィルタ関連
  isFilterModalOpen: z.boolean(),
  filterState: FilterStateSchema,
});

export type PageStateType = z.infer<typeof PageState>;

export const TasksPageStateCollection = createCollection(
  localOnlyCollectionOptions({
    id: "tasks-page-state-collection",
    getKey: (item) => item.id,
    schema: PageState,
    initialData: [
      {
        id: "page-state",
        isTaskModalOpen: false,
        taskModalMode: "create" as const,
        editingTask: null,
        selectedTaskIds: [],
        isFilterModalOpen: false,
        filterState: defaultFilterState,
      },
    ],
  }),
);
