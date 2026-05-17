import { createFileRoute } from '@tanstack/react-router'
import TensesApp from '@/components/TensesApp'

export const Route = createFileRoute('/')({
  component: TensesApp,
})
