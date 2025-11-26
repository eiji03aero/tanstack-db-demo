import { ProjectDetailForm } from "@/components/pages/project-detail/components/ProjectDetailForm";
import { TaskSection } from "@/components/pages/project-detail/components/TaskSection";
import { useProjectDetail } from "@/components/pages/project-detail/hooks/useProjectDetail";

export function ProjectDetailPage() {
  const { project, projectId, isLoading } = useProjectDetail();

  if (isLoading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <p className="text-muted-foreground">読み込み中...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold mb-6">プロジェクト詳細</h1>
        <p className="text-muted-foreground">プロジェクトが見つかりませんでした (ID: {projectId})</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">プロジェクト詳細</h1>
      <ProjectDetailForm project={project} />
      <TaskSection projectId={project.id} />
    </div>
  );
}
