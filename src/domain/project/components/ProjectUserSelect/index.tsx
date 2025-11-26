"use client";

import { MultiSelect } from "@/components/ui/multi-select";
import { useProjectAssign } from "@/domain/project/hooks/useProjectAssign";
import { useUsers } from "@/domain/user/hooks/useUsers";

type ProjectUserSelectProps = {
	projectId: number;
	className?: string;
	disabled?: boolean;
};

export function ProjectUserSelect({
	projectId,
	className,
	disabled = false,
}: ProjectUserSelectProps) {
	const { users, isLoading: isUsersLoading } = useUsers();
	const { assignedUserIds, isLoading: isAssignLoading, setAssignedUsers } =
		useProjectAssign({ projectId });

	const isLoading = isUsersLoading || isAssignLoading;

	const userOptions =
		users?.map((user) => ({
			value: String(user.id),
			label: user.name,
		})) ?? [];

	const selectedValues = assignedUserIds.map(String);

	const handleChange = (values: string[]) => {
		const userIds = values.map(Number);
		setAssignedUsers(userIds);
	};

	return (
		<MultiSelect
			options={userOptions}
			value={selectedValues}
			onChange={handleChange}
			placeholder="ユーザーを選択..."
			searchPlaceholder="ユーザーを検索..."
			emptyMessage="ユーザーが見つかりません"
			className={className}
			disabled={disabled || isLoading}
		/>
	);
}
