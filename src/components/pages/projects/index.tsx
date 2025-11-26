import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProjectCreateModal } from "@/components/pages/projects/components/ProjectCreateModal";
import { ProjectTable } from "@/components/pages/projects/components/ProjectTable";
import { useProjects } from "@/domain/project";

import { usePageState } from "@/components/pages/projects/hooks/usePageState";

export function ProjectsPage() {
	const { projects } = useProjects();
	const { state, openCreateModal, closeCreateModal } = usePageState();

	return (
		<div className="container mx-auto py-8 px-4">
			<div className="flex justify-between items-center mb-6">
				<h1 className="text-3xl font-bold">プロジェクト</h1>
				<Button onClick={openCreateModal}>
					<Plus className="h-4 w-4 mr-2" />
					新規作成
				</Button>
			</div>

			<ProjectTable projects={projects} />

			<ProjectCreateModal
				open={state.isCreateModalOpen}
				onClose={closeCreateModal}
			/>
		</div>
	);
}
