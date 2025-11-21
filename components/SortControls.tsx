'use client'

import { memo } from 'react'
import { SortField, SortOrder } from '@/types'

interface SortControlsProps {
  sortField: SortField
  sortOrder: SortOrder
  onSort: (field: SortField) => void
}

function SortControls({ sortField, sortOrder, onSort }: SortControlsProps) {
  const sortOptions: { field: SortField; label: string }[] = [
    { field: 'name', label: 'Name' },
    { field: 'email', label: 'Email' },
    { field: 'company', label: 'Company' },
    { field: 'createdAt', label: 'Date' },
  ]

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort-select" className="text-sm text-gray-600 whitespace-nowrap">
        Sort by:
      </label>
      <select
        id="sort-select"
        value={sortField}
        onChange={(e) => onSort(e.target.value as SortField)}
        className="px-3 py-2 border border-gray-700 text-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        aria-label="Sort contacts"
      >
        {sortOptions.map((option) => (
          <option key={option.field} value={option.field}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        onClick={() => onSort(sortField)}
        className="p-2 border border-gray-700 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label={`Sort ${sortOrder === 'asc' ? 'descending' : 'ascending'}`}
        title={`Sort ${sortOrder === 'asc' ? 'descending' : 'ascending'}`}
      >
        {sortOrder === 'asc' ? (
          <svg className="w-5 h-5" fill="none" stroke="black" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="black" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </button>
    </div>
  )
}

export default memo(SortControls)


