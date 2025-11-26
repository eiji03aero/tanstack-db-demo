import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: TopPage,
})

function TopPage() {
  return (
    <div>
      <h1>Welcome to Tanstack DB Demo</h1>
    </div>
  )
}
