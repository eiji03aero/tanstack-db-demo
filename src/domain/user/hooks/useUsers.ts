import { eq, inArray, useLiveQuery } from "@tanstack/react-db";

import { ProjectUsersCollection } from "@/domain/project/collections/project-user.collection";
import { UsersCollection } from "@/domain/user/collections/user.collection";

type UseUsersOptions = {
  projectIds?: number[];
};

export function useUsers({ projectIds }: UseUsersOptions = {}) {
  const { data: users, isLoading } = useLiveQuery((q) => {
    const baseQuery = q.from({ user: UsersCollection });

    if (projectIds && projectIds.length > 0) {
      return baseQuery
        .innerJoin({ projectUser: ProjectUsersCollection }, ({ user, projectUser }) => eq(user.id, projectUser.user_id))
        .where(({ projectUser }) => inArray(projectUser.project_id, projectIds))
        .select(({ user }) => ({
          id: user.id,
          name: user.name,
          created_at: user.created_at,
        }));
    }

    return baseQuery;
  });

  return {
    users,
    isLoading,
  };
}
