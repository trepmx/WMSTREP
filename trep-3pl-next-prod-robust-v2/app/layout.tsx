
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Trep 3PL — WMS',
  description: 'Sistema 3PL con dashboards para Admin, Worker y Client',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh antialiased">
        <div className="mx-auto max-w-7xl px-4">{children}</div>
      </body>
    </html>
  )
}
