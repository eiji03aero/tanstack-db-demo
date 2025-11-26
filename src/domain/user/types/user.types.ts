import type { z } from "zod";

import type {
	CreateUserInputSchema,
	UpdateUserInputSchema,
} from "@/domain/user/schemas/user.schema";

// Input型
export type CreateUserInput = z.infer<typeof CreateUserInputSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserInputSchema>;

// エラー型
export type UserError =
	| { type: "validation"; message: string }
	| { type: "api"; message: string };

// 操作結果
export type CreateUserResult =
	| { success: true }
	| { success: false; error: UserError };

export type UpdateUserResult =
	| { success: true }
	| { success: false; error: UserError };

export type DeleteUserResult =
	| { success: true }
	| { success: false; error: UserError };
