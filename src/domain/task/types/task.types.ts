import type { z } from "zod";

import type { CreateTaskInputSchema, UpdateTaskInputSchema } from "@/domain/task/schemas/task.schema";

// Input型
export type CreateTaskInput = z.infer<typeof CreateTaskInputSchema>;
export type UpdateTaskInput = z.infer<typeof UpdateTaskInputSchema>;

// エラー型
export type TaskError = { type: "validation"; message: string } | { type: "api"; message: string };

// 操作結果
export type CreateTaskResult = { success: true } | { success: false; error: TaskError };

export type UpdateTaskResult = { success: true } | { success: false; error: TaskError };

export type DeleteTaskResult = { success: true } | { success: false; error: TaskError };
