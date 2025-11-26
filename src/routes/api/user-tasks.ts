import { createFileRoute } from "@tanstack/react-router";

import type { UserTask } from "@/routes/api/-data";
import { getCurrentDateTime, projectUsers, tasks, users, userTasks } from "@/routes/api/-data";

export const Route = createFileRoute("/api/user-tasks")({
  server: {
    handlers: {
      // GET /api/user-tasks - 全UserTaskを取得
      GET: () => {
        return Response.json(userTasks);
      },

      // POST /api/user-tasks - 新規UserTaskを追加
      POST: async ({ request }) => {
        const body = await request.json();
        const { task_id, user_id } = body;

        // バリデーション: task_id
        if (task_id === undefined || typeof task_id !== "number") {
          return Response.json({ error: "task_id is required and must be a number" }, { status: 400 });
        }

        // バリデーション: user_id
        if (user_id === undefined || typeof user_id !== "number") {
          return Response.json({ error: "user_id is required and must be a number" }, { status: 400 });
        }

        // 存在チェック: タスクが存在するか
        const task = tasks.find((t) => t.id === task_id);
        if (!task) {
          return Response.json({ error: `Task with id ${task_id} not found` }, { status: 404 });
        }

        // 存在チェック: ユーザーが存在するか
        const userExists = users.some((u) => u.id === user_id);
        if (!userExists) {
          return Response.json({ error: `User with id ${user_id} not found` }, { status: 404 });
        }

        // 要件: ユーザーがそのタスクのプロジェクトにアサインされているかチェック
        const isUserInProject = projectUsers.some((pu) => pu.project_id === task.project_id && pu.user_id === user_id);
        if (!isUserInProject) {
          return Response.json(
            {
              error: `User ${user_id} is not assigned to the project ${task.project_id}`,
            },
            { status: 403 },
          );
        }

        // 重複チェック: 同じ組み合わせが既に存在しないか
        const duplicateExists = userTasks.some((ut) => ut.task_id === task_id && ut.user_id === user_id);
        if (duplicateExists) {
          return Response.json(
            {
              error: `User ${user_id} is already assigned to task ${task_id}`,
            },
            { status: 409 },
          );
        }

        const newUserTask: UserTask = {
          id: Math.max(...userTasks.map((ut) => ut.id), 0) + 1,
          task_id,
          user_id,
          created_at: getCurrentDateTime(),
        };

        userTasks.push(newUserTask);
        return Response.json(newUserTask, { status: 201 });
      },

      // DELETE /api/user-tasks/:id - UserTaskを削除
      DELETE: async ({ request }) => {
        const url = new URL(request.url);
        const id = Number(url.pathname.split("/").pop());
        const userTaskIndex = userTasks.findIndex((ut) => ut.id === id);

        if (userTaskIndex === -1) {
          return Response.json({ error: `UserTask with id ${id} not found` }, { status: 404 });
        }

        const deletedUserTask = userTasks[userTaskIndex];
        userTasks.splice(userTaskIndex, 1);

        return Response.json({
          message: "UserTask deleted successfully",
          userTask: deletedUserTask,
        });
      },
    },
  },
});
