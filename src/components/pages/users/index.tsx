import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { UserCreateModal } from "@/components/pages/users/components/UserCreateModal";
import { UserTable } from "@/components/pages/users/components/UserTable";
import { useUsers } from "@/domain/user";

import { usePageState } from "@/components/pages/users/hooks/usePageState";

export function UsersPage() {
	const { users } = useUsers();
	const { state, openCreateModal, closeCreateModal } = usePageState();

	return (
		<div className="container mx-auto py-8 px-4">
			<div className="flex justify-between items-center mb-6">
				<h1 className="text-3xl font-bold">ユーザー</h1>
				<Button onClick={openCreateModal}>
					<Plus className="h-4 w-4 mr-2" />
					新規作成
				</Button>
			</div>

			<UserTable users={users} />

			<UserCreateModal
				open={state.isCreateModalOpen}
				onClose={closeCreateModal}
			/>
		</div>
	);
}
