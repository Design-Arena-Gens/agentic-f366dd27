"use client"

import Link from 'next/link'
import { useLocalStorage } from '@/lib/storage'
import type { Project } from '@/lib/types'
import { getSeedProjects } from '@/lib/data'
import { getStatusPill } from '@/lib/ui'
import { format } from 'date-fns'

export default function ProjectsPage() {
  const [projects, setProjects] = useLocalStorage<Project[]>('projects', getSeedProjects())

  function remove(id: string) {
    setProjects(projects.filter(p => p.id !== id))
  }

  return (
    <div className="container-max space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="heading">Projects</h1>
        <Link href="/projects/new" className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/15 text-sm">New Project</Link>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-gray-400 text-xs uppercase">
            <tr className="text-left">
              <th className="py-2 px-3 font-normal">ID</th>
              <th className="py-2 px-3 font-normal">Project</th>
              <th className="py-2 px-3 font-normal">Client</th>
              <th className="py-2 px-3 font-normal">Status</th>
              <th className="py-2 px-3 font-normal">Target</th>
              <th className="py-2 px-3 font-normal">Budget</th>
              <th className="py-2 px-3 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id} className="border-t border-space-steel/40">
                <td className="py-2 px-3 text-gray-400">{p.id}</td>
                <td className="py-2 px-3 text-white"><Link href={`/projects/${p.id}`} className="hover:underline">{p.name}</Link></td>
                <td className="py-2 px-3 text-gray-300">{p.client}</td>
                <td className="py-2 px-3">{getStatusPill(p.status)}</td>
                <td className="py-2 px-3 text-gray-300">{format(new Date(p.targetDate), 'MMM d, yyyy')}</td>
                <td className="py-2 px-3 text-gray-300">${p.budgetUsd.toLocaleString()}</td>
                <td className="py-2 px-3 text-right">
                  <Link href={`/projects/${p.id}`} className="text-xs text-blue-300 hover:underline mr-3">Edit</Link>
                  <button onClick={() => remove(p.id)} className="text-xs text-rose-300 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
