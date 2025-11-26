import { z } from "zod";

// User型定義
export const UserSchema = z.object({
	id: z.number(),
	name: z.string(),
	created_at: z.string(), // "yyyy-mm-dd HH:MM" 形式
});

export type User = z.infer<typeof UserSchema>;

// ユーザー名のバリデーションスキーマ
export const UserNameSchema = z
	.string()
	.min(1, "ユーザー名を入力してください");

// 作成時の入力スキーマ
export const CreateUserInputSchema = z.object({
	name: UserNameSchema,
});

// 更新時の入力スキーマ
export const UpdateUserInputSchema = z.object({
	name: UserNameSchema,
});
