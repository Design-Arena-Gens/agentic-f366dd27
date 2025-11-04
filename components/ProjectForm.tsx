"use client"

import { useRouter } from 'next/navigation'
import { useLocalStorage } from '@/lib/storage'
import type { Project, ProjectStatus } from '@/lib/types'
import { getSeedProjects } from '@/lib/data'
import { useMemo, useState } from 'react'

const statuses: ProjectStatus[] = ['Design', 'Engineering', 'Fabrication', 'On Site', 'Complete']

export default function ProjectForm({ id }: { id?: string }) {
  const router = useRouter()
  const [projects, setProjects] = useLocalStorage<Project[]>('projects', getSeedProjects())

  const editing = useMemo(() => projects.find(p => p.id === id), [projects, id])

  const [form, setForm] = useState<Project>(
    editing ?? {
      id: `mx-${Date.now()}`,
      name: '',
      client: '',
      status: 'Design',
      targetDate: new Date(),
      budgetUsd: 0,
      location: ''
    }
  )

  function update<K extends keyof Project>(key: K, value: Project[K]) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  function save() {
    const list = [...projects]
    const idx = list.findIndex(p => p.id === form.id)
    const normalized: Project = { ...form, targetDate: new Date(form.targetDate) }
    if (idx >= 0) list[idx] = normalized
    else list.unshift(normalized)
    setProjects(list)
    router.push('/projects')
  }

  return (
    <div className="card p-6 max-w-3xl">
      <div className="heading mb-4">{editing ? 'Edit Project' : 'New Project'}</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="text-sm text-gray-300">Name
          <input value={form.name} onChange={e => update('name', e.target.value)} className="mt-1 w-full bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2 outline-none" />
        </label>
        <label className="text-sm text-gray-300">Client
          <input value={form.client} onChange={e => update('client', e.target.value)} className="mt-1 w-full bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2 outline-none" />
        </label>
        <label className="text-sm text-gray-300">Location
          <input value={form.location ?? ''} onChange={e => update('location', e.target.value)} className="mt-1 w-full bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2 outline-none" />
        </label>
        <label className="text-sm text-gray-300">Status
          <select value={form.status} onChange={e => update('status', e.target.value as ProjectStatus)} className="mt-1 w-full bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2 outline-none">
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label className="text-sm text-gray-300">Target Date
          <input type="date" value={toDateInput(form.targetDate)} onChange={e => update('targetDate', new Date(e.target.value))} className="mt-1 w-full bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2 outline-none" />
        </label>
        <label className="text-sm text-gray-300">Budget (USD)
          <input type="number" value={form.budgetUsd} onChange={e => update('budgetUsd', Number(e.target.value))} className="mt-1 w-full bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2 outline-none" />
        </label>
      </div>
      <div className="mt-6 flex gap-2">
        <button onClick={save} className="px-4 py-2 rounded bg-white/10 hover:bg-white/15">Save</button>
        <button onClick={() => router.back()} className="px-4 py-2 rounded bg-space-steel/40">Cancel</button>
      </div>
    </div>
  )
}

function toDateInput(d: Date) {
  const date = new Date(d)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
