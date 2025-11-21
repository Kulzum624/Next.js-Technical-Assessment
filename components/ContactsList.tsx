'use client'

import { memo, useMemo } from 'react'
import { useContacts } from '@/hooks/useContacts'
import { Contact, SortField } from '@/types'
import ContactRow from './ContactRow'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import Pagination from './Pagination'
import ErrorState from './ErrorState'
import EmptyState from './EmptyState'
import LoadingState from './LoadingState'

interface ContactsListProps {
    onSelectContact: (contact: Contact) => void
    selectedContactId?: string
}

function ContactsList({ onSelectContact, selectedContactId }: ContactsListProps) {
    const { contacts, total, loading, error, filters, setFilters, retry } = useContacts()

    const handleSort = (field: SortField) => {
        setFilters({
            sortField: field,
            sortOrder: filters.sortField === field && filters.sortOrder === 'asc' ? 'desc' : 'asc',
        })
    }

    const handleSearch = (search: string) => {
        setFilters({ search, page: 1 })
    }

    const handlePageChange = (page: number) => {
        setFilters({ page })
    }

    const totalPages = useMemo(() => Math.ceil(total / filters.pageSize), [total, filters.pageSize])

    if (error) {
        return <ErrorState message={error} onRetry={retry} />
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                    <SearchBar value={filters.search} onChange={handleSearch} />
                </div>
                <SortControls
                    sortField={filters.sortField}
                    sortOrder={filters.sortOrder}
                    onSort={handleSort}
                />
            </div>

            {loading ? (
                <LoadingState />
            ) : contacts.length === 0 ? (
                <EmptyState message="No contacts found. Try adjusting your search." />
            ) : (
                <>
                    <div className="border border-gray-700 rounded-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full" role="table" aria-label="Contacts list">
                                <thead className="bg-gray-500">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                                            Name
                                        </th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                                            Email
                                        </th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                                            Phone
                                        </th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                                            Company
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-700">
                                    {contacts.map((contact) => (
                                        <ContactRow
                                            key={contact.id}
                                            contact={contact}
                                            isSelected={contact.id === selectedContactId}
                                            onSelect={onSelectContact}
                                        />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <Pagination
                        currentPage={filters.page}
                        totalPages={totalPages}
                        totalItems={total}
                        onPageChange={handlePageChange}
                    />
                </>
            )}
        </div>
    )
}

export default memo(ContactsList)
