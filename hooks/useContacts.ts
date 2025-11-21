import { useState, useEffect, useCallback } from 'react'
import { Contact, ContactsFilters } from '@/types'
import { getContacts } from '@/lib/data'

interface UseContactsReturn {
  contacts: Contact[]
  total: number
  loading: boolean
  error: string | null
  filters: ContactsFilters
  setFilters: (filters: Partial<ContactsFilters>) => void
  retry: () => void
}

export function useContacts(): UseContactsReturn {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFiltersState] = useState<ContactsFilters>({
    search: '',
    sortField: 'name',
    sortOrder: 'asc',
    page: 1,
    pageSize: 20,
  })

  const fetchContacts = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const result = await getContacts(filters)
      setContacts(result.contacts)
      setTotal(result.total)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setContacts([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchContacts()
  }, [fetchContacts])

  const setFilters = useCallback((newFilters: Partial<ContactsFilters>) => {
    setFiltersState((prev) => ({
      ...prev,
      ...newFilters,
      page: newFilters.page ?? (newFilters.search !== undefined ? 1 : prev.page),
    }))
  }, [])

  const retry = useCallback(() => {
    fetchContacts()
  }, [fetchContacts])

  return {
    contacts,
    total,
    loading,
    error,
    filters,
    setFilters,
    retry,
  }
}


