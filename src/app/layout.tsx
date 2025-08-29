// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Todo App',
  description: 'A modern todo application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <header className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-primary-blue flex items-center justify-center gap-2">
              <span className="text-primary-blue">◆</span>
              Todo App
            </h1>
          </header>
          <main>
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}