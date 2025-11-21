'use client'

import { useState } from 'react'
import ContactsList from '@/components/ContactsList'
import TasksPanel from '@/components/TasksPanel'
import { Contact } from '@/types'

export default function Home() {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)

  return (
    <main className="min-h-screen bg-gray-500/50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-center text-white mb-2">
            Contacts & Tasks Manager
          </h1>
          <p className="text-gray-100 text-center">
            Manage your contacts and tasks efficiently
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-200/50 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Contacts
            </h2>
            <ContactsList
              onSelectContact={setSelectedContact}
              selectedContactId={selectedContact?.id}
            />
          </div>

          <div className="bg-gray-200/50 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Tasks
            </h2>
            <TasksPanel contactId={selectedContact?.id} contactName={selectedContact?.name} />
          </div>
        </div>
      </div>
    </main>
  )
}


