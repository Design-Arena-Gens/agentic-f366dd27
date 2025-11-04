"use client"

import { Search, PlusCircle } from 'lucide-react'
import Link from 'next/link'

export default function Topbar() {
  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-space-steel/50 bg-space-gray/40 backdrop-blur">
      <div className="flex items-center gap-3 text-gray-400">
        <Search size={18} />
        <input
          placeholder="Search missions, clients, materials..."
          className="bg-transparent outline-none text-sm w-80 placeholder:text-gray-500"
        />
      </div>
      <div className="flex items-center gap-2">
        <Link href="/projects/new" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-sm">
          <PlusCircle size={16} /> New Project
        </Link>
      </div>
    </header>
  )
}
