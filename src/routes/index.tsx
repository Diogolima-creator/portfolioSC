import { createFileRoute } from '@tanstack/react-router'
import Landing from '../landing/Landing'

export const Route = createFileRoute('/' as never)({
  component: Landing,
})
