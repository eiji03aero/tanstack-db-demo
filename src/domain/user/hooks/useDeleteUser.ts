import { UsersCollection } from "@/domain/user/collections/user.collection";
import { useTransactionTracking } from "@/lib/tanstack-db/useTransactionTracking";

export function useDeleteUser() {
	const { storeTransaction, isSubmitting, lastError } = useTransactionTracking();

	const deleteUser = (id: number): void => {
		const tx = UsersCollection.delete(id);
		storeTransaction(tx);
	};

	return { deleteUser, isSubmitting, lastError };
}
