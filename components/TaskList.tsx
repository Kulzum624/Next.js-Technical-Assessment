'use client'

import { memo } from 'react'
import { Task } from '@/types'
import TaskItem from './TaskItem'
import TaskForm from './TaskForm'

interface TaskListProps {
  tasks: Task[]
  editingTaskId: string | null
  onEdit: (id: string) => void
  onUpdate: (id: string, title: string, description?: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
  onToggle: (id: string) => Promise<void>
  onCancelEdit: () => void
}

function TaskList({
  tasks,
  editingTaskId,
  onEdit,
  onUpdate,
  onDelete,
  onToggle,
  onCancelEdit,
}: TaskListProps) {
  return (
    <div className="space-y-2" role="list" aria-label="Tasks list">
      {tasks.map((task) =>
        editingTaskId === task.id ? (
          <TaskForm
            key={task.id}
            initialTitle={task.title}
            initialDescription={task.description}
            onSubmit={(title, description) => onUpdate(task.id, title, description)}
            onCancel={onCancelEdit}
            submitLabel="Update Task"
          />
        ) : (
          <TaskItem
            key={task.id}
            task={task}
            onEdit={() => onEdit(task.id)}
            onDelete={() => onDelete(task.id)}
            onToggle={() => onToggle(task.id)}
          />
        )
      )}
    </div>
  )
}

export default memo(TaskList)


