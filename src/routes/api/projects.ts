import { createFileRoute } from "@tanstack/react-router";

import type { Project } from "@/routes/api/-data";
import { projects, getCurrentDateTime } from "@/routes/api/-data";

export const Route = createFileRoute("/api/projects")({
  server: {
    handlers: {
      // GET /api/projects - 全プロジェクトを取得
      GET: () => {
        return Response.json(projects);
      },

      // POST /api/projects - 新規プロジェクトを追加
      POST: async ({ request }) => {
        const body = await request.json();
        const { name } = body;

        if (!name || typeof name !== "string") {
          return Response.json(
            { error: "name is required and must be a string" },
            { status: 400 },
          );
        }

        const newProject: Project = {
          id: Math.max(...projects.map((p) => p.id), 0) + 1,
          name,
          created_at: getCurrentDateTime(),
        };

        projects.push(newProject);
        return Response.json(newProject, { status: 201 });
      },

      // PUT /api/projects/:id - プロジェクトを更新
      PUT: async ({ request }) => {
        const url = new URL(request.url);
        const id = Number(url.pathname.split("/").pop());
        const body = await request.json();
        const { name } = body;

        if (!name || typeof name !== "string") {
          return Response.json(
            { error: "name is required and must be a string" },
            { status: 400 },
          );
        }

        const projectIndex = projects.findIndex((p) => p.id === id);

        if (projectIndex === -1) {
          return Response.json(
            { error: `Project with id ${id} not found` },
            { status: 404 },
          );
        }

        projects[projectIndex].name = name;
        return Response.json(projects[projectIndex]);
      },

      // DELETE /api/projects/:id - プロジェクトを削除
      DELETE: async ({ request }) => {
        const url = new URL(request.url);
        const id = Number(url.pathname.split("/").pop());
        const projectIndex = projects.findIndex((p) => p.id === id);

        if (projectIndex === -1) {
          return Response.json(
            { error: `Project with id ${id} not found` },
            { status: 404 },
          );
        }

        const deletedProject = projects[projectIndex];
        projects.splice(projectIndex, 1);

        return Response.json({
          message: "Project deleted successfully",
          project: deletedProject,
        });
      },
    },
  },
});
