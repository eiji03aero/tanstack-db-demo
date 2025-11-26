import { queryCollectionOptions } from "@tanstack/query-db-collection";
import { createCollection } from "@tanstack/react-db";

import { queryClient } from "@/lib/tanstack-query/client";
import {
  ProjectSchema,
  type Project,
} from "@/domain/project/schemas/project.schema";

// プロジェクトコレクション
export const ProjectsCollection = createCollection(
  queryCollectionOptions({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await fetch("/api/projects");
      if (!response.ok) {
        throw new Error("Failed to fetch projects");
      }
      const data = (await response.json()) as Project[];
      return data;
    },
    getKey: (project) => project.id,
    schema: ProjectSchema,
    queryClient,
    onInsert: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map(async (m) => {
          const response = await fetch("/api/projects", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: m.modified.name }),
          });
          if (!response.ok) {
            throw new Error("Failed to insert project");
          }
          return await response.json();
        }),
      );
    },
    onUpdate: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map(async (m) => {
          const response = await fetch(`/api/projects/${m.original.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: m.modified.name }),
          });
          if (!response.ok) {
            throw new Error("Failed to update project");
          }
          return await response.json();
        }),
      );
    },
    onDelete: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map(async (m) => {
          const response = await fetch(`/api/projects/${m.original.id}`, {
            method: "DELETE",
          });
          if (!response.ok) {
            throw new Error("Failed to delete project");
          }
          return await response.json();
        }),
      );
    },
  }),
);
