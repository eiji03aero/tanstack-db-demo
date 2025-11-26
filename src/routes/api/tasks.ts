import { createFileRoute } from "@tanstack/react-router";

import type { Task, TaskStatus } from "@/routes/api/-data";
import { getCurrentDateTime, projects, tasks } from "@/routes/api/-data";

const validStatuses: TaskStatus[] = ["todo", "in_progress", "done"];

function isValidStatus(status: unknown): status is TaskStatus {
  return typeof status === "string" && validStatuses.includes(status as TaskStatus);
}

export const Route = createFileRoute("/api/tasks")({
  server: {
    handlers: {
      // GET /api/tasks - 全タスクを取得
      GET: () => {
        return Response.json(tasks);
      },

      // POST /api/tasks - 新規タスクを追加
      POST: async ({ request }) => {
        const body = await request.json();
        const { project_id, name, status } = body;

        if (!project_id || typeof project_id !== "number") {
          return Response.json({ error: "project_id is required and must be a number" }, { status: 400 });
        }

        const projectExists = projects.some((p) => p.id === project_id);
        if (!projectExists) {
          return Response.json({ error: `Project with id ${project_id} not found` }, { status: 404 });
        }

        if (!name || typeof name !== "string") {
          return Response.json({ error: "name is required and must be a string" }, { status: 400 });
        }

        const taskStatus: TaskStatus = isValidStatus(status) ? status : "todo";

        const newTask: Task = {
          id: Math.max(...tasks.map((t) => t.id), 0) + 1,
          project_id,
          name,
          status: taskStatus,
          created_at: getCurrentDateTime(),
        };

        tasks.push(newTask);
        return Response.json(newTask, { status: 201 });
      },

      // PUT /api/tasks/:id - タスクを更新
      PUT: async ({ request }) => {
        const url = new URL(request.url);
        const id = Number(url.pathname.split("/").pop());
        const body = await request.json();
        const { name, status } = body;

        const taskIndex = tasks.findIndex((t) => t.id === id);

        if (taskIndex === -1) {
          return Response.json({ error: `Task with id ${id} not found` }, { status: 404 });
        }

        if (name !== undefined) {
          if (typeof name !== "string") {
            return Response.json({ error: "name must be a string" }, { status: 400 });
          }
          tasks[taskIndex].name = name;
        }

        if (status !== undefined) {
          if (!isValidStatus(status)) {
            return Response.json({ error: `status must be one of: ${validStatuses.join(", ")}` }, { status: 400 });
          }
          tasks[taskIndex].status = status;
        }

        return Response.json(tasks[taskIndex]);
      },

      // DELETE /api/tasks/:id - タスクを削除
      DELETE: async ({ request }) => {
        const url = new URL(request.url);
        const id = Number(url.pathname.split("/").pop());
        const taskIndex = tasks.findIndex((t) => t.id === id);

        if (taskIndex === -1) {
          return Response.json({ error: `Task with id ${id} not found` }, { status: 404 });
        }

        const deletedTask = tasks[taskIndex];
        tasks.splice(taskIndex, 1);

        return Response.json({
          message: "Task deleted successfully",
          task: deletedTask,
        });
      },
    },
  },
});
