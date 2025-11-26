import { queryCollectionOptions } from "@tanstack/query-db-collection";
import { createCollection } from "@tanstack/react-db";

import { queryClient } from "@/lib/tanstack-query/client";
import { UserSchema, type User } from "@/domain/user/schemas/user.schema";

// ユーザーコレクション
export const UsersCollection = createCollection(
	queryCollectionOptions({
		queryKey: ["users"],
		queryFn: async () => {
			const response = await fetch("/api/users");
			if (!response.ok) {
				throw new Error("Failed to fetch users");
			}
			const data = (await response.json()) as User[];
			return data;
		},
		getKey: (user) => user.id,
		schema: UserSchema,
		queryClient,
		onInsert: async ({ transaction }) => {
			await Promise.all(
				transaction.mutations.map(async (m) => {
					const response = await fetch("/api/users", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ name: m.modified.name }),
					});
					if (!response.ok) {
						throw new Error("Failed to insert user");
					}
					return await response.json();
				}),
			);
		},
		onUpdate: async ({ transaction }) => {
			await Promise.all(
				transaction.mutations.map(async (m) => {
					const response = await fetch(`/api/users/${m.original.id}`, {
						method: "PUT",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ name: m.modified.name }),
					});
					if (!response.ok) {
						throw new Error("Failed to update user");
					}
					return await response.json();
				}),
			);
		},
		onDelete: async ({ transaction }) => {
			await Promise.all(
				transaction.mutations.map(async (m) => {
					const response = await fetch(`/api/users/${m.original.id}`, {
						method: "DELETE",
					});
					if (!response.ok) {
						throw new Error("Failed to delete user");
					}
					return await response.json();
				}),
			);
		},
	}),
);
