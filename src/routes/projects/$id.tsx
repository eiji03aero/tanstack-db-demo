import { createFileRoute } from '@tanstack/react-router'
import { ProjectDetailPage } from '@/components/pages/project-detail'

export const Route = createFileRoute('/projects/$id')({
  ssr: false,
  component: ProjectDetailPage,
})
