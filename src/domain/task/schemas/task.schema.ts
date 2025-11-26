import { z } from "zod";

// TaskStatus型定義
export const TaskStatusSchema = z.enum(["todo", "in_progress", "done"]);
export type TaskStatus = z.infer<typeof TaskStatusSchema>;

// ステータスの日本語ラベル
export const TaskStatusLabels: Record<TaskStatus, string> = {
  todo: "未着手",
  in_progress: "進行中",
  done: "完了",
};

// Task型定義
export const TaskSchema = z.object({
  id: z.number(),
  project_id: z.number(),
  name: z.string(),
  status: TaskStatusSchema,
  created_at: z.string(), // "yyyy-mm-dd HH:MM" 形式
});

export type Task = z.infer<typeof TaskSchema>;

// タスク名のバリデーションスキーマ
export const TaskNameSchema = z.string().min(1, "タスク名を入力してください");

// 作成時の入力スキーマ
export const CreateTaskInputSchema = z.object({
  name: TaskNameSchema,
  status: TaskStatusSchema.default("todo"),
});

// 更新時の入力スキーマ
export const UpdateTaskInputSchema = z.object({
  name: TaskNameSchema.optional(),
  status: TaskStatusSchema.optional(),
});
