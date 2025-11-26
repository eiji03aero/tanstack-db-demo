import { UsersCollection } from "@/domain/user/collections/user.collection";
import type { UpdateUserInput } from "@/domain/user/types/user.types";
import { useTransactionTracking } from "@/lib/tanstack-db/useTransactionTracking";

export function useUpdateUser() {
	const { storeTransaction, isSubmitting, lastError } = useTransactionTracking();

	const updateUser = (id: number, input: UpdateUserInput): void => {
		const tx = UsersCollection.update(id, (draft) => {
			draft.name = input.name.trim();
		});
		storeTransaction(tx);
	};

	return { updateUser, isSubmitting, lastError };
}
