import { UsersCollection } from "@/domain/user/collections/user.collection";
import type { CreateUserInput } from "@/domain/user/types/user.types";
import { useTransactionTracking } from "@/lib/tanstack-db/useTransactionTracking";

export function useCreateUser() {
	const { storeTransaction, isSubmitting, lastError } = useTransactionTracking();

	const createUser = (input: CreateUserInput): void => {
		const tx = UsersCollection.insert({
			id: 0, // サーバー側で自動採番
			name: input.name.trim(),
			created_at: "", // サーバー側で設定
		});
		storeTransaction(tx);
	};

	return { createUser, isSubmitting, lastError };
}
