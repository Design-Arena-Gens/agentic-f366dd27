"use client"

import { useLocalStorage } from '@/lib/storage'
import type { Client } from '@/lib/types'
import { useState } from 'react'

const seed: Client[] = [
  { id: 'c-001', name: 'NovaTech', contact: 'Alex Chen', email: 'alex@novatech.io' },
  { id: 'c-002', name: 'Orbital U', contact: 'Maya Patel', email: 'mpatel@orbitalu.edu' },
  { id: 'c-003', name: 'Littoral Dev', contact: 'Tom Reynolds', email: 'tom@littoral.dev' },
]

export default function ClientsPage() {
  const [clients, setClients] = useLocalStorage<Client[]>('clients', seed)
  const [form, setForm] = useState<Client>({ id: `c-${Date.now()}`, name: '', contact: '', email: '' })

  function add() {
    if (!form.name) return
    setClients([form, ...clients])
    setForm({ id: `c-${Date.now()}`, name: '', contact: '', email: '' })
  }

  function remove(id: string) {
    setClients(clients.filter(c => c.id !== id))
  }

  return (
    <div className="container-max space-y-4">
      <h1 className="heading">Clients</h1>

      <div className="card p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2" />
          <input placeholder="Contact" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} className="bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2" />
          <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2" />
          <button onClick={add} className="rounded bg-white/10 hover:bg-white/15 px-3">Add</button>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-gray-400 text-xs uppercase">
            <tr className="text-left">
              <th className="py-2 px-3 font-normal">ID</th>
              <th className="py-2 px-3 font-normal">Name</th>
              <th className="py-2 px-3 font-normal">Contact</th>
              <th className="py-2 px-3 font-normal">Email</th>
              <th className="py-2 px-3 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {clients.map(c => (
              <tr key={c.id} className="border-t border-space-steel/40">
                <td className="py-2 px-3 text-gray-400">{c.id}</td>
                <td className="py-2 px-3 text-white">{c.name}</td>
                <td className="py-2 px-3 text-gray-300">{c.contact}</td>
                <td className="py-2 px-3 text-gray-300">{c.email}</td>
                <td className="py-2 px-3 text-right">
                  <button onClick={() => remove(c.id)} className="text-xs text-rose-300 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
