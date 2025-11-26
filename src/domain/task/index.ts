// Collections
export { TasksCollection } from "@/domain/task/collections/task.collection";
export { UserTasksCollection } from "@/domain/task/collections/user-task.collection";

// Components
export { TaskFormModal } from "@/domain/task/components/TaskFormModal";
export { TaskTable } from "@/domain/task/components/TaskTable";
export { useTaskTable } from "@/domain/task/components/TaskTable/useTaskTable";
export type { TaskTableColumn, TaskTableRow } from "@/domain/task/components/TaskTable/useTaskTable";
export { TaskUserSelect } from "@/domain/task/components/TaskUserSelect";

// Hooks
export { useCreateTask } from "@/domain/task/hooks/useCreateTask";
export { useDeleteTask } from "@/domain/task/hooks/useDeleteTask";
export { useTaskAssign } from "@/domain/task/hooks/useTaskAssign";
export { useTaskAssignees } from "@/domain/task/hooks/useTaskAssignees";
export { useTasks } from "@/domain/task/hooks/useTasks";
export { useTasksByProjectId } from "@/domain/task/hooks/useTasksByProjectId";
export { useUpdateTask } from "@/domain/task/hooks/useUpdateTask";

// Schemas
export {
  type Task,
  TaskSchema,
  type TaskStatus,
  TaskStatusLabels,
  TaskStatusSchema,
} from "@/domain/task/schemas/task.schema";
export {
  type CreateUserTaskInput,
  CreateUserTaskInputSchema,
  type UserTask,
  UserTaskSchema,
} from "@/domain/task/schemas/user-task.schema";

// Types
export type {
  CreateTaskInput,
  CreateTaskResult,
  DeleteTaskResult,
  TaskError,
  UpdateTaskInput,
  UpdateTaskResult,
} from "@/domain/task/types/task.types";
