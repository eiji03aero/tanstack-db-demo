import { z } from "zod";

// Project型定義
export const ProjectSchema = z.object({
	id: z.number(),
	name: z.string(),
	created_at: z.string(), // "yyyy-mm-dd HH:MM" 形式
});

export type Project = z.infer<typeof ProjectSchema>;

// プロジェクト名のバリデーションスキーマ
export const ProjectNameSchema = z
	.string()
	.min(1, "プロジェクト名を入力してください");

// 作成時の入力スキーマ
export const CreateProjectInputSchema = z.object({
	name: ProjectNameSchema,
});

// 更新時の入力スキーマ
export const UpdateProjectInputSchema = z.object({
	name: ProjectNameSchema,
});
