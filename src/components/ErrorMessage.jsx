import { AlertTriangle, RefreshCw } from 'lucide-react'

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="w-full max-w-5xl mx-auto p-4">
      <div className="bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-xl p-5 text-center">
        <AlertTriangle className="mx-auto mb-2 text-red-500" size={40} />
        <p className="text-red-700 dark:text-red-300 font-medium mb-3">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        )}
      </div>
    </div>
  )
}