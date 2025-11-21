import { getContacts, createTask, getTasks, toggleTask, deleteTask, initializeData } from '@/lib/data'
import { Contact, Task } from '@/types'

describe('Data API', () => {
  beforeEach(() => {
    initializeData()
  })

  describe('getContacts', () => {
    it('should return paginated contacts', async () => {
      const result = await getContacts({ page: 1, pageSize: 10 })
      expect(result.contacts).toHaveLength(10)
      expect(result.total).toBeGreaterThan(0)
    })

    it('should filter contacts by search term', async () => {
      const allContacts = await getContacts({ page: 1, pageSize: 10000 })
      const firstContact = allContacts.contacts[0]

      const result = await getContacts({
        search: firstContact.name,
        page: 1,
        pageSize: 10,
      })

      expect(result.contacts.length).toBeGreaterThan(0)
      expect(result.contacts[0].name).toContain(firstContact.name)
    })

    it('should sort contacts', async () => {
      const resultAsc = await getContacts({
        sortField: 'name',
        sortOrder: 'asc',
        page: 1,
        pageSize: 10,
      })

      const resultDesc = await getContacts({
        sortField: 'name',
        sortOrder: 'desc',
        page: 1,
        pageSize: 10,
      })

      expect(resultAsc.contacts[0].name).not.toBe(resultDesc.contacts[0].name)
    })
  })

  describe('Tasks API', () => {
    let contactId: string

    beforeEach(async () => {
      const contacts = await getContacts({ page: 1, pageSize: 1 })
      contactId = contacts.contacts[0].id
    })

    it('should create a task', async () => {
      const task = await createTask({
        contactId,
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
      })

      expect(task.id).toBeDefined()
      expect(task.title).toBe('Test Task')
      expect(task.contactId).toBe(contactId)
    })

    it('should get tasks for a contact', async () => {
      await createTask({
        contactId,
        title: 'Task 1',
        completed: false,
      })

      const tasks = await getTasks(contactId)
      expect(tasks.length).toBeGreaterThan(0)
      expect(tasks[0].contactId).toBe(contactId)
    })

    it('should toggle task completion', async () => {
      const task = await createTask({
        contactId,
        title: 'Toggle Task',
        completed: false,
      })

      const toggled = await toggleTask(task.id)
      expect(toggled.completed).toBe(true)

      const toggledAgain = await toggleTask(task.id)
      expect(toggledAgain.completed).toBe(false)
    })

    it('should delete a task', async () => {
      const task = await createTask({
        contactId,
        title: 'Delete Task',
        completed: false,
      })

      await deleteTask(task.id)

      const tasks = await getTasks(contactId)
      expect(tasks.find((t) => t.id === task.id)).toBeUndefined()
    })
  })
})

