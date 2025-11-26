// Collections
export { UsersCollection } from "@/domain/user/collections/user.collection";

// Hooks
export { useCreateUser } from "@/domain/user/hooks/useCreateUser";
export { useUpdateUser } from "@/domain/user/hooks/useUpdateUser";
export { useDeleteUser } from "@/domain/user/hooks/useDeleteUser";
export { useUsers } from "@/domain/user/hooks/useUsers";

// Schemas
export { UserSchema, type User } from "@/domain/user/schemas/user.schema";

// Types
export type {
	CreateUserInput,
	UpdateUserInput,
	UserError,
	CreateUserResult,
	UpdateUserResult,
	DeleteUserResult,
} from "@/domain/user/types/user.types";
