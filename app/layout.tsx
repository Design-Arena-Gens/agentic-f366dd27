import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'
import Sidebar from '@/components/Sidebar'
import Topbar from '@/components/Topbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AstraShade Ops - Dashboard',
  description: 'SpaceX-inspired operations dashboard for a design/build shading company',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className + ' bg-space-black text-gray-200'}>
        <div className="min-h-screen grid grid-cols-[240px_1fr] grid-rows-[56px_1fr]">
          <div className="row-span-2 bg-space-gray/60 border-r border-space-steel/50">
            <Sidebar />
          </div>
          <div className="col-start-2">
            <Topbar />
          </div>
          <main className="col-start-2 p-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
