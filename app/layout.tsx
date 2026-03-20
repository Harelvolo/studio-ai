import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import I18nProvider from '@/components/I18nProvider'

export const metadata: Metadata = {
  title: 'StudioAI - Professional AI Studio Photos',
  description: 'Generate stunning professional studio photos with AI while preserving your facial identity',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0a0a] text-white">
        <I18nProvider>
          <Navbar />
          <main className="pt-16">
            {children}
          </main>
        </I18nProvider>
      </body>
    </html>
  )
}
