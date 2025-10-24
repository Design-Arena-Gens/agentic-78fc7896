import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Data Structures Assignment Guide',
  description: 'Complete guide covering Arrays, Stack, Queue, and Linked List',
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
