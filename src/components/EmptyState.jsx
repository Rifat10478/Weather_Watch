import { Info } from 'lucide-react'

export function EmptyState({ icon = Info, title, message }) {
  const Icon = icon
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center">
      <Icon size={40} className="text-gray-400 mb-2" />
      <p className="font-medium text-gray-700 dark:text-gray-300">{title}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{message}</p>
    </div>
  )
}