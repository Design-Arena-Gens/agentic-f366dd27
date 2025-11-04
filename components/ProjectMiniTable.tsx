"use client"

import Link from 'next/link'
import { format } from 'date-fns'
import { getStatusPill } from '@/lib/ui'
import { getRecentProjects } from '@/lib/data'

export default function ProjectMiniTable({ items = getRecentProjects(5) }: { items?: ReturnType<typeof getRecentProjects> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-gray-400 text-xs uppercase">
          <tr className="text-left">
            <th className="py-2 pr-4 font-normal">Project</th>
            <th className="py-2 pr-4 font-normal">Client</th>
            <th className="py-2 pr-4 font-normal">Status</th>
            <th className="py-2 pr-4 font-normal">Target</th>
          </tr>
        </thead>
        <tbody>
          {items.map(p => (
            <tr key={p.id} className="border-t border-space-steel/40">
              <td className="py-2 pr-4"><Link href={`/projects/${p.id}`} className="hover:underline text-white">{p.name}</Link></td>
              <td className="py-2 pr-4 text-gray-300">{p.client}</td>
              <td className="py-2 pr-4">{getStatusPill(p.status)}</td>
              <td className="py-2 pr-4 text-gray-300">{format(p.targetDate, 'MMM d, yyyy')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
