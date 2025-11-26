import { z } from "zod";

// UserTask型定義（タスク-ユーザー中間テーブル）
export const UserTaskSchema = z.object({
  id: z.number(),
  task_id: z.number(),
  user_id: z.number(),
  created_at: z.string(), // "yyyy-mm-dd HH:MM" 形式
});

export type UserTask = z.infer<typeof UserTaskSchema>;

// 作成時の入力スキーマ
export const CreateUserTaskInputSchema = z.object({
  task_id: z.number().positive("タスクIDは正の整数である必要があります"),
  user_id: z.number().positive("ユーザーIDは正の整数である必要があります"),
});

export type CreateUserTaskInput = z.infer<typeof CreateUserTaskInputSchema>;
