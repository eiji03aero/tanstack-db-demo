import {
  createCollection,
  localOnlyCollectionOptions,
} from "@tanstack/react-db";
import { z } from "zod";

export const PageState = z.object({
  id: z.literal("page-state"),
  isCreateModalOpen: z.boolean(),
});

export type PageStateType = z.infer<typeof PageState>;

export const ProjectsStateCollection = createCollection(
  localOnlyCollectionOptions({
    id: "projects-state-collection",
    getKey: (item) => item.id,
    schema: PageState,
    initialData: [
      {
        id: "page-state",
        isCreateModalOpen: false,
      },
    ],
  }),
);
