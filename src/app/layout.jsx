import './globals.css'
import { QueryProvider } from '@/lib/providers/QueryProvider'

export const metadata = {
  title: 'Obsidian with Jarvis',
  description: 'AI-Powered Knowledge Management System',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground">
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  )
}
