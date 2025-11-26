import { queryCollectionOptions } from "@tanstack/query-db-collection";
import { createCollection } from "@tanstack/react-db";

import { queryClient } from "@/lib/tanstack-query/client";
import {
	ProjectUserSchema,
	type ProjectUser,
} from "@/domain/project/schemas/project-user.schema";

// プロジェクトユーザーコレクション
export const ProjectUsersCollection = createCollection(
	queryCollectionOptions({
		queryKey: ["project-users"],
		queryFn: async () => {
			const response = await fetch("/api/project-users");
			if (!response.ok) {
				throw new Error("Failed to fetch project users");
			}
			const data = (await response.json()) as ProjectUser[];
			return data;
		},
		getKey: (projectUser) => projectUser.id,
		schema: ProjectUserSchema,
		queryClient,
		onInsert: async ({ transaction }) => {
			await Promise.all(
				transaction.mutations.map(async (m) => {
					const response = await fetch("/api/project-users", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							project_id: m.modified.project_id,
							user_id: m.modified.user_id,
						}),
					});
					if (!response.ok) {
						throw new Error("Failed to insert project user");
					}
					return await response.json();
				}),
			);
		},
		onDelete: async ({ transaction }) => {
			await Promise.all(
				transaction.mutations.map(async (m) => {
					const response = await fetch(`/api/project-users/${m.original.id}`, {
						method: "DELETE",
					});
					if (!response.ok) {
						throw new Error("Failed to delete project user");
					}
					return await response.json();
				}),
			);
		},
	}),
);
