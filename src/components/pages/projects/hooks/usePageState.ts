import { eq, useLiveQuery } from "@tanstack/react-db";

import {
  type PageStateType,
  ProjectsStateCollection,
} from "@/components/pages/projects/collections/ProjectsStateCollection";

export function usePageState() {
  const { data } = useLiveQuery((q) =>
    q
      .from({ state: ProjectsStateCollection })
      .where(({ state }) => eq(state.id, "page-state"))
  );
  const state = data[0] as PageStateType;

  const openCreateModal = () => {
    ProjectsStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isCreateModalOpen = true;
    });
  };

  const closeCreateModal = () => {
    ProjectsStateCollection.update("page-state", (draft) => {
      (draft as PageStateType).isCreateModalOpen = false;
    });
  };

  return {
    state,
    openCreateModal,
    closeCreateModal,
  };
}
