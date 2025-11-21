import { renderHook, waitFor } from '@testing-library/react'
import { useContacts } from '@/hooks/useContacts'
import { getContacts } from '@/lib/data'

jest.mock('@/lib/data')

describe('useContacts', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should fetch contacts on mount', async () => {
    const mockContacts = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1-123-456-7890',
        createdAt: '2024-01-01T00:00:00Z',
      },
    ]

    ;(getContacts as jest.Mock).mockResolvedValue({
      contacts: mockContacts,
      total: 1,
    })

    const { result } = renderHook(() => useContacts())

    expect(result.current.loading).toBe(true)

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.contacts).toEqual(mockContacts)
    expect(result.current.total).toBe(1)
  })

  it('should handle errors', async () => {
    ;(getContacts as jest.Mock).mockRejectedValue(new Error('Failed to fetch'))

    const { result } = renderHook(() => useContacts())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.error).toBe('Failed to fetch')
    expect(result.current.contacts).toEqual([])
  })

  it('should update filters', async () => {
    ;(getContacts as jest.Mock).mockResolvedValue({
      contacts: [],
      total: 0,
    })

    const { result } = renderHook(() => useContacts())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    result.current.setFilters({ search: 'test' })

    await waitFor(() => {
      expect(result.current.filters.search).toBe('test')
    })
  })
})


