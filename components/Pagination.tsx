'use client'

import { memo } from 'react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  totalItems: number
  onPageChange: (page: number) => void
}

function Pagination({ currentPage, totalPages, totalItems, onPageChange }: PaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i)
        }
        pages.push('...')
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1)
        pages.push('...')
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        pages.push(1)
        pages.push('...')
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i)
        }
        pages.push('...')
        pages.push(totalPages)
      }
    }

    return pages
  }

  return (
    <div className="flex items-center justify-between text-gray-600">
      <div className="text-sm text-gray-600">
        Showing {Math.min((currentPage - 1) * 20 + 1, totalItems)} to{' '}
        {Math.min(currentPage * 20, totalItems)} of {totalItems} contacts
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 border border-gray-700 text-gray-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Previous page"
        >
          Previous
        </button>

        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === 'number' && onPageChange(page)}
            disabled={page === '...' || page === currentPage}
            className={`px-3 py-1 border rounded-lg ${
              page === currentPage
                ? 'bg-blue-500 text-gray-100 border-blue-500'
                : 'border-gray-700 hover:bg-blue-500/50'
            } disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500`}
            aria-label={typeof page === 'number' ? `Go to page ${page}` : undefined}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border border-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Next page"
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default memo(Pagination)


