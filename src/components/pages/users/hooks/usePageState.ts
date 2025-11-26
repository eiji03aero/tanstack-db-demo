import { eq, useLiveQuery } from "@tanstack/react-db";

import {
  type PageStateType,
  UsersStateCollection,
} from "@/components/pages/users/collections/UsersStateCollection";

export function usePageState() {
  const { data } = useLiveQuery((q) =>
    q
      .from({ state: UsersStateCollection })
      .where(({ state }) => eq(state.id, "page-state"))
  );
  const state = data[0] as PageStateType;

  const openCreateModal = () => {
    UsersStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isCreateModalOpen = true;
    });
  };

  const closeCreateModal = () => {
    UsersStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isCreateModalOpen = false;
    });
  };

  return {
    state,
    openCreateModal,
    closeCreateModal,
  };
}
