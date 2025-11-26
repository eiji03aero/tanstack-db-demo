// Collections
export { ProjectsCollection } from "@/domain/project/collections/project.collection";
export { ProjectUsersCollection } from "@/domain/project/collections/project-user.collection";

// Components
export { ProjectUserSelect } from "@/domain/project/components/ProjectUserSelect";

// Hooks
export { useCreateProject } from "@/domain/project/hooks/useCreateProject";
export { useUpdateProject } from "@/domain/project/hooks/useUpdateProject";
export { useDeleteProject } from "@/domain/project/hooks/useDeleteProject";
export { useProjects } from "@/domain/project/hooks/useProjects";
export { useProjectById } from "@/domain/project/hooks/useProjectById";
export { useProjectAssign } from "@/domain/project/hooks/useProjectAssign";

// Schemas
export { ProjectSchema, type Project } from "@/domain/project/schemas/project.schema";
export {
	ProjectUserSchema,
	type ProjectUser,
	type CreateProjectUserInput,
} from "@/domain/project/schemas/project-user.schema";

// Types
export type {
	CreateProjectInput,
	UpdateProjectInput,
	ProjectError,
	CreateProjectResult,
	UpdateProjectResult,
	DeleteProjectResult,
} from "@/domain/project/types/project.types";
