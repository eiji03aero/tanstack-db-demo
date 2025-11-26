"use client";

import { MultiSelect } from "@/components/ui/multi-select";
import { useTaskAssign } from "@/domain/task/hooks/useTaskAssign";
import { useUsers } from "@/domain/user/hooks/useUsers";

type TaskUserSelectProps = {
  taskId: number;
  projectId: number; // プロジェクトにアサインされているユーザーのみを表示するため
  className?: string;
  disabled?: boolean;
};

export function TaskUserSelect({ taskId, projectId, className, disabled = false }: TaskUserSelectProps) {
  // プロジェクトにアサインされているユーザーのみを取得
  const { users, isLoading: isUsersLoading } = useUsers({ projectIds: [projectId] });
  const { assignedUserIds, isLoading: isAssignLoading, setAssignedUsers } = useTaskAssign({ taskId });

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
      placeholder="担当者を選択..."
      searchPlaceholder="担当者を検索..."
      emptyMessage="担当者が見つかりません"
      className={className}
      disabled={disabled || isLoading}
    />
  );
}
