import { eq, useLiveQuery } from "@tanstack/react-db";

import { ProjectsCollection } from "@/domain/project/collections/project.collection";

export function useProjectById(id: number) {
	// リアルタイムで特定のプロジェクトを取得
	const { data: [project], isLoading } = useLiveQuery((q) =>
		q
			.from({ project: ProjectsCollection })
			.where(({ project }) => eq(project.id, id)),
	);

	return {
		project,
		isLoading,
	};
}
