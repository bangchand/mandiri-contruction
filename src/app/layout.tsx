import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mandiri Konstruksi - Kontraktor Profesional',
  description: 'Mandiri Konstruksi adalah perusahaan kontraktor profesional yang berdedikasi dalam membangun masa depan Indonesia melalui konstruksi berkualitas.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}