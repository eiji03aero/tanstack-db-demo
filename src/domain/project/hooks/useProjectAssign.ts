import { eq, useLiveQuery } from "@tanstack/react-db";

import { ProjectUsersCollection } from "@/domain/project/collections/project-user.collection";
import type { ProjectUser } from "@/domain/project/schemas/project-user.schema";

type UseProjectAssignReturn = {
	assignedUserIds: number[];
	projectUsers: ProjectUser[];
	isLoading: boolean;
	assignUser: (userId: number) => void;
	unassignUser: (userId: number) => void;
	setAssignedUsers: (userIds: number[]) => void;
};

type UseProjectAssignParams = {
	projectId: number;
};

export function useProjectAssign({
	projectId,
}: UseProjectAssignParams): UseProjectAssignReturn {
	const { data: projectUsers, isLoading } = useLiveQuery((q) =>
		q
			.from({ projectUser: ProjectUsersCollection })
			.where(({ projectUser }) => eq(projectUser.project_id, projectId))
			.select(({ projectUser }) => ({
				id: projectUser.id,
				project_id: projectUser.project_id,
				user_id: projectUser.user_id,
				created_at: projectUser.created_at,
			})),
	);

	const assignedUserIds = projectUsers?.map((pu) => pu.user_id) ?? [];

	const assignUser = (userId: number) => {
		// 既にアサインされている場合は何もしない
		if (assignedUserIds.includes(userId)) {
			return;
		}

		ProjectUsersCollection.insert({
			id: Date.now(), // 仮IDとしてタイムスタンプを使用（サーバーで上書きされる）
			project_id: projectId,
			user_id: userId,
			created_at: new Date().toISOString().slice(0, 16).replace("T", " "),
		});
	};

	const unassignUser = (userId: number) => {
		const projectUser = projectUsers?.find((pu) => pu.user_id === userId);
		if (projectUser) {
			ProjectUsersCollection.delete(projectUser.id);
		}
	};

	const setAssignedUsers = (userIds: number[]) => {
		const currentUserIds = assignedUserIds;

		// 追加するユーザー
		const toAdd = userIds.filter((id) => !currentUserIds.includes(id));
		// 削除するユーザー
		const toRemove = currentUserIds.filter((id) => !userIds.includes(id));

		// 追加
		for (const userId of toAdd) {
			assignUser(userId);
		}

		// 削除
		for (const userId of toRemove) {
			unassignUser(userId);
		}
	};

	return {
		assignedUserIds,
		projectUsers: projectUsers ?? [],
		isLoading,
		assignUser,
		unassignUser,
		setAssignedUsers,
	};
}
