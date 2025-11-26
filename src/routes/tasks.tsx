import { createFileRoute } from "@tanstack/react-router";

import { TasksPage } from "@/components/pages/tasks";

export const Route = createFileRoute("/tasks")({
  ssr: false,
  component: TasksPage,
});
