import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Conversational BI Dashboard',
  description: 'AI-generated interactive dashboards from natural language',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans bg-[#050a14] text-slate-200 min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  )
}
