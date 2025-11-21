'use client'

import { memo } from 'react'

function LoadingState() {
  return (
    <div className="text-center py-12" aria-label="Loading">
      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      <p className="mt-4 text-gray-600">Loading contacts...</p>
    </div>
  )
}

export default memo(LoadingState)


