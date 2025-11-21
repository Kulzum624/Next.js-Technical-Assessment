'use client'

import { memo } from 'react'
import { Task } from '@/types'

interface TaskItemProps {
  task: Task
  onEdit: () => void
  onDelete: () => void
  onToggle: () => void
}

function TaskItem({ task, onEdit, onDelete, onToggle }: TaskItemProps) {
  return (
    <div
      className={`p-4 border rounded-lg ${
        task.completed ? 'bg-gray-50 opacity-75' : 'bg-white'
      }`}
      role="listitem"
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          className="mt-1 h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <div className="flex-1 min-w-0">
          <h3
            className={`text-sm font-medium ${
              task.completed ? 'line-through text-gray-500' : 'text-gray-900'
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p
              className={`mt-1 text-sm ${
                task.completed ? 'line-through text-gray-400' : 'text-gray-600'
              }`}
            >
              {task.description}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={onEdit}
            className="px-3 py-1 text-sm text-blue-600 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            aria-label={`Edit task "${task.title}"`}
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="px-3 py-1 text-sm text-red-600 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
            aria-label={`Delete task "${task.title}"`}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default memo(TaskItem)


