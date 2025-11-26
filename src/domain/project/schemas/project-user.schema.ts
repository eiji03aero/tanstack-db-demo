import { z } from "zod";

// ProjectUser型定義
export const ProjectUserSchema = z.object({
	id: z.number(),
	project_id: z.number(),
	user_id: z.number(),
	created_at: z.string(), // "yyyy-mm-dd HH:MM" 形式
});

export type ProjectUser = z.infer<typeof ProjectUserSchema>;

// 作成時の入力スキーマ
export const CreateProjectUserInputSchema = z.object({
	project_id: z.number().positive("プロジェクトIDは正の整数である必要があります"),
	user_id: z.number().positive("ユーザーIDは正の整数である必要があります"),
});

export type CreateProjectUserInput = z.infer<typeof CreateProjectUserInputSchema>;
