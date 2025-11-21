import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CT Manager',
  description: 'Manage your contacts and tasks efficiently',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}


