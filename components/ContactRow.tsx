'use client'

import { memo } from 'react'
import { Contact } from '@/types'

interface ContactRowProps {
  contact: Contact
  isSelected: boolean
  onSelect: (contact: Contact) => void
}

function ContactRow({ contact, isSelected, onSelect }: ContactRowProps) {
  return (
    <tr
      className={`cursor-pointer transition-colors ${
        isSelected
          ? 'bg-blue-200 hover:bg-blue-300'
          : 'hover:bg-blue-200/50 focus-within:bg-blue-200'
      }`}
      onClick={() => onSelect(contact)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(contact)
        }
      }}
      tabIndex={0}
      aria-selected={isSelected}
    >
      <td className="px-4 py-3 text-sm text-gray-900">{contact.name}</td>
      <td className="px-4 py-3 text-sm text-gray-600">{contact.email}</td>
      <td className="px-4 py-3 text-sm text-gray-600">{contact.phone}</td>
      <td className="px-4 py-3 text-sm text-gray-600">{contact.company || '-'}</td>
    </tr>
  )
}

export default memo(ContactRow)


