import { useLiveQuery } from "@tanstack/react-db";

import { ProjectsCollection } from "@/domain/project/collections/project.collection";

export function useProjects() {
	// リアルタイムでプロジェクト一覧を取得
	const { data: projects } = useLiveQuery((q) =>
		q.from({ project: ProjectsCollection }),
	);

	return {
		projects,
	};
}
