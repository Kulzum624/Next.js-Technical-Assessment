import { Contact, Task } from '@/types'

// In-memory data storage
let contacts: Contact[] = []
let tasks: Task[] = []
let nextContactId = 1
let nextTaskId = 1

// Generate mock data
const firstNames = [
  'John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Jessica',
  'William', 'Ashley', 'James', 'Amanda', 'Christopher', 'Melissa', 'Daniel',
  'Michelle', 'Matthew', 'Kimberly', 'Anthony', 'Amy', 'Mark', 'Angela',
  'Donald', 'Stephanie', 'Steven', 'Nicole', 'Paul', 'Elizabeth', 'Andrew',
  'Helen', 'Joshua', 'Sandra', 'Kenneth', 'Donna', 'Kevin', 'Carol', 'Brian',
  'Ruth', 'George', 'Sharon', 'Edward', 'Michelle', 'Ronald', 'Laura',
  'Timothy', 'Sarah', 'Jason', 'Kimberly', 'Jeffrey', 'Deborah'
]

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White',
  'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill',
  'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell',
  'Mitchell', 'Carter', 'Roberts'
]

const companies = [
  'Acme Corp', 'Tech Solutions', 'Global Industries', 'Digital Services',
  'Innovation Labs', 'Future Systems', 'Smart Solutions', 'NextGen Tech',
  'Cloud Services', 'Data Analytics', 'Software Inc', 'Web Solutions',
  'Mobile Apps', 'Enterprise Systems', 'Creative Agency'
]

function generateEmail(firstName: string, lastName: string): string {
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'company.com', 'example.com']
  const domain = domains[Math.floor(Math.random() * domains.length)]
  return `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}`
}

function generatePhone(): string {
  return `+1-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`
}

function generateContacts(count: number): Contact[] {
  const generated: Contact[] = []
  const usedNames = new Set<string>()

  for (let i = 0; i < count; i++) {
    let firstName: string
    let lastName: string
    let fullName: string
    let attempts = 0
    const maxAttempts = 50

    // Ensure unique names (with max attempts to avoid infinite loop)
    do {
      firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
      lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
      fullName = `${firstName} ${lastName}`
      attempts++
    } while (usedNames.has(fullName) && attempts < maxAttempts)

    // If still duplicate after max attempts, use a combination with index
    // This is very rare given the name pool size
    if (usedNames.has(fullName)) {
      const firstNameIndex = i % firstNames.length
      const lastNameIndex = Math.floor(i / firstNames.length) % lastNames.length
      firstName = firstNames[firstNameIndex]
      lastName = lastNames[lastNameIndex]
      fullName = `${firstName} ${lastName}`
    }

    usedNames.add(fullName)

    const contact: Contact = {
      id: `contact-${nextContactId++}`,
      name: fullName,
      email: generateEmail(firstName, lastName),
      phone: generatePhone(),
      company: Math.random() > 0.3 ? companies[Math.floor(Math.random() * companies.length)] : undefined,
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    }

    generated.push(contact)
  }

  return generated
}

// Initialize with 10k+ contacts (lazy initialization)
export function initializeData() {
  if (contacts.length === 0) {
    contacts = generateContacts(10000)
  }
}

// Lazy initialization - will be called on first API request
// This prevents blocking server startup
function ensureInitialized() {
  if (contacts.length === 0) {
    contacts = generateContacts(10000)
  }
}

// Simulate API delay
// Reduced delay in test environment for faster tests
function delay(ms: number = 300): Promise<void> {
  const delayMs = process.env.NODE_ENV === 'test' ? 10 : ms
  return new Promise((resolve) => setTimeout(resolve, delayMs))
}

const disableFailures =
  process.env.DISABLE_SIMULATED_FAILURES === 'true' ||
  process.env.NEXT_PUBLIC_DISABLE_SIMULATED_FAILURES === 'true'

const failureRateValue =
  process.env.NEXT_PUBLIC_SIMULATED_FAILURE_RATE ||
  process.env.SIMULATED_FAILURE_RATE ||
  '0.1'

const FAILURE_RATE = disableFailures ? 0 : parseFloat(failureRateValue)

// Simulate random failures (10% chance by default)
function shouldFail(): boolean {
  if (FAILURE_RATE <= 0) {
    return false
  }
  return Math.random() < FAILURE_RATE
}

// Contacts API
export async function getContacts(params: {
  search?: string
  sortField?: string
  sortOrder?: 'asc' | 'desc'
  page?: number
  pageSize?: number
}): Promise<{ contacts: Contact[]; total: number }> {
  ensureInitialized()
  await delay()

  if (shouldFail()) {
    throw new Error('Failed to fetch contacts')
  }

  let filtered = [...contacts]

  // Apply search filter
  if (params.search) {
    const searchLower = params.search.toLowerCase()
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().includes(searchLower) ||
        c.email.toLowerCase().includes(searchLower) ||
        c.phone.includes(searchLower) ||
        (c.company && c.company.toLowerCase().includes(searchLower))
    )
  }

  // Apply sorting
  if (params.sortField) {
    filtered.sort((a, b) => {
      const aVal = a[params.sortField as keyof Contact] || ''
      const bVal = b[params.sortField as keyof Contact] || ''
      const comparison = String(aVal).localeCompare(String(bVal))
      return params.sortOrder === 'desc' ? -comparison : comparison
    })
  }

  const total = filtered.length
  const page = params.page || 1
  const pageSize = params.pageSize || 20
  const start = (page - 1) * pageSize
  const end = start + pageSize

  return {
    contacts: filtered.slice(start, end),
    total,
  }
}

export async function getContact(id: string): Promise<Contact | null> {
  ensureInitialized()
  await delay()

  if (shouldFail()) {
    throw new Error('Failed to fetch contact')
  }

  return contacts.find((c) => c.id === id) || null
}

// Tasks API
export async function getTasks(contactId?: string): Promise<Task[]> {
  await delay()

  if (shouldFail()) {
    throw new Error('Failed to fetch tasks')
  }

  let filtered = [...tasks]

  if (contactId) {
    filtered = filtered.filter((t) => t.contactId === contactId)
  }

  return filtered.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
}

export async function createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
  await delay()

  if (shouldFail()) {
    throw new Error('Failed to create task')
  }

  const newTask: Task = {
    ...task,
    id: `task-${nextTaskId++}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  tasks.push(newTask)
  return newTask
}

export async function updateTask(id: string, updates: Partial<Task>): Promise<Task> {
  await delay()

  if (shouldFail()) {
    throw new Error('Failed to update task')
  }

  const index = tasks.findIndex((t) => t.id === id)
  if (index === -1) {
    throw new Error('Task not found')
  }

  tasks[index] = {
    ...tasks[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }

  return tasks[index]
}

export async function deleteTask(id: string): Promise<void> {
  await delay()

  if (shouldFail()) {
    throw new Error('Failed to delete task')
  }

  const index = tasks.findIndex((t) => t.id === id)
  if (index === -1) {
    throw new Error('Task not found')
  }

  tasks.splice(index, 1)
}

export async function toggleTask(id: string): Promise<Task> {
  const task = tasks.find((t) => t.id === id)
  if (!task) {
    throw new Error('Task not found')
  }

  return updateTask(id, { completed: !task.completed })
}

