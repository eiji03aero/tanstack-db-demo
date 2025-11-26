import { createCollection, localOnlyCollectionOptions } from "@tanstack/react-db";
import { z } from "zod";

import { TaskSchema } from "@/domain/task/schemas/task.schema";

export const PageState = z.object({
  id: z.literal("page-state"),
  isTaskModalOpen: z.boolean(),
  taskModalMode: z.enum(["create", "edit"]),
  editingTask: TaskSchema.nullable(),
  selectedTaskIds: z.array(z.number()),
});

export type PageStateType = z.infer<typeof PageState>;

export const ProjectDetailStateCollection = createCollection(
  localOnlyCollectionOptions({
    id: "project-detail-state-collection",
    getKey: (item) => item.id,
    schema: PageState,
    initialData: [
      {
        id: "page-state",
        isTaskModalOpen: false,
        taskModalMode: "create" as const,
        editingTask: null,
        selectedTaskIds: [],
      },
    ],
  }),
);
