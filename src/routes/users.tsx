import { createFileRoute } from '@tanstack/react-router'
import { UsersPage } from '@/components/pages/users'

export const Route = createFileRoute('/users')({
  ssr: false,
  component: UsersPage,
})
