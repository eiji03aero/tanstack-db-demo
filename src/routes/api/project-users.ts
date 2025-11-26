import { createFileRoute } from "@tanstack/react-router";

import type { ProjectUser } from "@/routes/api/-data";
import {
  projectUsers,
  projects,
  users,
  getCurrentDateTime,
} from "@/routes/api/-data";

export const Route = createFileRoute("/api/project-users")({
  server: {
    handlers: {
      // GET /api/project-users - 全ProjectUserを取得
      GET: () => {
        return Response.json(projectUsers);
      },

      // POST /api/project-users - 新規ProjectUserを追加
      POST: async ({ request }) => {
        const body = await request.json();
        const { project_id, user_id } = body;

        // バリデーション: project_id
        if (project_id === undefined || typeof project_id !== "number") {
          return Response.json(
            { error: "project_id is required and must be a number" },
            { status: 400 },
          );
        }

        // バリデーション: user_id
        if (user_id === undefined || typeof user_id !== "number") {
          return Response.json(
            { error: "user_id is required and must be a number" },
            { status: 400 },
          );
        }

        // 存在チェック: プロジェクトが存在するか
        const projectExists = projects.some((p) => p.id === project_id);
        if (!projectExists) {
          return Response.json(
            { error: `Project with id ${project_id} not found` },
            { status: 404 },
          );
        }

        // 存在チェック: ユーザーが存在するか
        const userExists = users.some((u) => u.id === user_id);
        if (!userExists) {
          return Response.json(
            { error: `User with id ${user_id} not found` },
            { status: 404 },
          );
        }

        // 重複チェック: 同じ組み合わせが既に存在しないか
        const duplicateExists = projectUsers.some(
          (pu) => pu.project_id === project_id && pu.user_id === user_id,
        );
        if (duplicateExists) {
          return Response.json(
            {
              error: `User ${user_id} is already assigned to project ${project_id}`,
            },
            { status: 409 },
          );
        }

        const newProjectUser: ProjectUser = {
          id: Math.max(...projectUsers.map((pu) => pu.id), 0) + 1,
          project_id,
          user_id,
          created_at: getCurrentDateTime(),
        };

        projectUsers.push(newProjectUser);
        return Response.json(newProjectUser, { status: 201 });
      },

      // DELETE /api/project-users/:id - ProjectUserを削除
      DELETE: async ({ request }) => {
        const url = new URL(request.url);
        const id = Number(url.pathname.split("/").pop());
        const projectUserIndex = projectUsers.findIndex((pu) => pu.id === id);

        if (projectUserIndex === -1) {
          return Response.json(
            { error: `ProjectUser with id ${id} not found` },
            { status: 404 },
          );
        }

        const deletedProjectUser = projectUsers[projectUserIndex];
        projectUsers.splice(projectUserIndex, 1);

        return Response.json({
          message: "ProjectUser deleted successfully",
          projectUser: deletedProjectUser,
        });
      },
    },
  },
});
