import type { z } from "zod";

import type {
	CreateProjectInputSchema,
	UpdateProjectInputSchema,
} from "@/domain/project/schemas/project.schema";

// Input型
export type CreateProjectInput = z.infer<typeof CreateProjectInputSchema>;
export type UpdateProjectInput = z.infer<typeof UpdateProjectInputSchema>;

// エラー型
export type ProjectError =
	| { type: "validation"; message: string }
	| { type: "api"; message: string };

// 操作結果
export type CreateProjectResult =
	| { success: true }
	| { success: false; error: ProjectError };

export type UpdateProjectResult =
	| { success: true }
	| { success: false; error: ProjectError };

export type DeleteProjectResult =
	| { success: true }
	| { success: false; error: ProjectError };
