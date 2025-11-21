'use client'

import { memo, useState } from 'react'
import { useTasks } from '@/hooks/useTasks'
import TaskList from './TaskList'
import TaskForm from './TaskForm'
import ErrorState from './ErrorState'
import EmptyState from './EmptyState'
import LoadingState from './LoadingState'

interface TasksPanelProps {
  contactId?: string
  contactName?: string
}

function TasksPanel({ contactId, contactName }: TasksPanelProps) {
  const { tasks, loading, error, createTask, updateTask, deleteTask, toggleTask, retry } =
    useTasks(contactId)
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  const handleCreate = async (title: string, description?: string) => {
    if (!contactId) return

    try {
      await createTask({
        contactId,
        title,
        description,
      })
      setShowForm(false)
    } catch (err) {
      // Error is handled by the hook
    }
  }

  const handleUpdate = async (id: string, title: string, description?: string) => {
    try {
      await updateTask(id, { title, description })
      setEditingTaskId(null)
    } catch (err) {
      // Error is handled by the hook
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id)
      } catch (err) {
        // Error is handled by the hook
      }
    }
  }

  if (!contactId) {
    return (
      <EmptyState message="Select a contact to view and manage their tasks" />
    )
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Tasks for <span className="font-semibold">{contactName}</span>
        </p>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Add task"
          >
            Add Task
          </button>
        )}
      </div>

      {showForm && (
        <TaskForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
          submitLabel="Create Task"
        />
      )}

      {loading ? (
        <LoadingState />
      ) : tasks.length === 0 ? (
        <EmptyState message="No tasks yet. Create your first task!" />
      ) : (
        <TaskList
          tasks={tasks}
          editingTaskId={editingTaskId}
          onEdit={setEditingTaskId}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          onToggle={toggleTask}
          onCancelEdit={() => setEditingTaskId(null)}
        />
      )}
    </div>
  )
}

export default memo(TasksPanel)


