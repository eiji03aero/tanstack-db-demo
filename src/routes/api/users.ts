import { createFileRoute } from '@tanstack/react-router'
import type { User } from "@/routes/api/-data";
import { users, getCurrentDateTime } from "@/routes/api/-data";

export const Route = createFileRoute('/api/users')({
  server: {
    handlers: {
      // GET /api/users - 全ユーザーを取得
      GET: () => {
        return Response.json(users)
      },

      // POST /api/users - 新規ユーザーを追加
      POST: async ({ request }) => {
        const body = await request.json()
        const { name } = body

        if (!name || typeof name !== 'string') {
          return Response.json(
            { error: 'name is required and must be a string' },
            { status: 400 }
          )
        }

        const newUser: User = {
          id: Math.max(...users.map(u => u.id), 0) + 1,
          name,
          created_at: getCurrentDateTime(),
        }

        users.push(newUser)
        return Response.json(newUser, { status: 201 })
      },

      // PUT /api/users/:id - ユーザーを更新
      PUT: async ({ request }) => {
        const url = new URL(request.url)
        const id = Number(url.pathname.split('/').pop())
        const body = await request.json()
        const { name } = body

        if (!name || typeof name !== 'string') {
          return Response.json(
            { error: 'name is required and must be a string' },
            { status: 400 }
          )
        }

        const userIndex = users.findIndex(u => u.id === id)

        if (userIndex === -1) {
          return Response.json(
            { error: `User with id ${id} not found` },
            { status: 404 }
          )
        }

        users[userIndex].name = name
        return Response.json(users[userIndex])
      },

      // DELETE /api/users/:id - ユーザーを削除
      DELETE: async ({ request }) => {
        const url = new URL(request.url)
        const id = Number(url.pathname.split('/').pop())
        const userIndex = users.findIndex(u => u.id === id)

        if (userIndex === -1) {
          return Response.json(
            { error: `User with id ${id} not found` },
            { status: 404 }
          )
        }

        const deletedUser = users[userIndex]
        users.splice(userIndex, 1)

        return Response.json({
          message: 'User deleted successfully',
          user: deletedUser,
        })
      },
    },
  },
})
