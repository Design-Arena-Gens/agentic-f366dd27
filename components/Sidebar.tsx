"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, FolderKanban, Users2, Boxes, Settings } from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
  { href: '/clients', label: 'Clients', icon: Users2 },
  { href: '/inventory', label: 'Inventory', icon: Boxes },
]

export default function Sidebar() {
  const pathname = usePathname()
  return (
    <aside className="h-full flex flex-col">
      <div className="px-4 py-4 border-b border-space-steel/50">
        <Link href="/" className="block">
          <div className="text-white text-lg font-semibold tracking-widest uppercase">AstraShade</div>
          <div className="text-xs text-gray-400 tracking-widest uppercase">Mission Control</div>
        </Link>
      </div>
      <nav className="p-3 space-y-1">
        {nav.map(item => {
          const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
          const Icon = item.icon
          return (
            <Link key={item.href} href={item.href} className={clsx(
              'flex items-center gap-3 px-3 py-2 rounded-md transition-colors',
              active ? 'bg-space-steel/40 text-white' : 'text-gray-300 hover:bg-space-steel/30 hover:text-white'
            )}>
              <Icon size={18} />
              <span className="text-sm tracking-wide">{item.label}</span>
            </Link>
          )
        })}
      </nav>
      <div className="mt-auto p-3 border-t border-space-steel/50 text-gray-400 text-xs flex items-center gap-2">
        <Settings size={14} />
        <span>v1.0</span>
      </div>
    </aside>
  )
}
