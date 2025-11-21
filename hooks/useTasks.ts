import { useState, useEffect, useCallback } from 'react'
import { Task } from '@/types'
import { getTasks, createTask, updateTask, deleteTask, toggleTask } from '@/lib/data'

interface UseTasksReturn {
  tasks: Task[]
  loading: boolean
  error: string | null
  createTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed'>) => Promise<void>
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>
  deleteTask: (id: string) => Promise<void>
  toggleTask: (id: string) => Promise<void>
  retry: () => void
}

export function useTasks(contactId?: string): UseTasksReturn {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchTasks = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const result = await getTasks(contactId)
      setTasks(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setTasks([])
    } finally {
      setLoading(false)
    }
  }, [contactId])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const handleCreateTask = useCallback(
    async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed'>) => {
      const optimisticTask: Task = {
        ...taskData,
        id: `temp-${Date.now()}`,
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      // Optimistic update
      setTasks((prev) => [optimisticTask, ...prev])

      try {
        const newTask = await createTask({
          ...taskData,
          completed: false,
        })
        setTasks((prev) => prev.map((t) => (t.id === optimisticTask.id ? newTask : t)))
      } catch (err) {
        // Rollback on error
        setTasks((prev) => prev.filter((t) => t.id !== optimisticTask.id))
        setError(err instanceof Error ? err.message : 'Failed to create task')
        throw err
      }
    },
    []
  )

  const handleUpdateTask = useCallback(async (id: string, updates: Partial<Task>) => {
    const originalTasks = [...tasks]
    const taskIndex = tasks.findIndex((t) => t.id === id)

    if (taskIndex === -1) return

    // Optimistic update
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t))
    )

    try {
      await updateTask(id, updates)
    } catch (err) {
      // Rollback on error
      setTasks(originalTasks)
      setError(err instanceof Error ? err.message : 'Failed to update task')
      throw err
    }
  }, [tasks])

  const handleDeleteTask = useCallback(async (id: string) => {
    const originalTasks = [...tasks]
    const taskToDelete = tasks.find((t) => t.id === id)

    if (!taskToDelete) return

    // Optimistic update
    setTasks((prev) => prev.filter((t) => t.id !== id))

    try {
      await deleteTask(id)
    } catch (err) {
      // Rollback on error
      setTasks(originalTasks)
      setError(err instanceof Error ? err.message : 'Failed to delete task')
      throw err
    }
  }, [tasks])

  const handleToggleTask = useCallback(
    async (id: string) => {
      const task = tasks.find((t) => t.id === id)
      if (!task) return

      const originalTasks = [...tasks]

      // Optimistic update
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() } : t
        )
      )

      try {
        await toggleTask(id)
      } catch (err) {
        // Rollback on error
        setTasks(originalTasks)
        setError(err instanceof Error ? err.message : 'Failed to toggle task')
        throw err
      }
    },
    [tasks]
  )

  const retry = useCallback(() => {
    fetchTasks()
  }, [fetchTasks])

  return {
    tasks,
    loading,
    error,
    createTask: handleCreateTask,
    updateTask: handleUpdateTask,
    deleteTask: handleDeleteTask,
    toggleTask: handleToggleTask,
    retry,
  }
}


