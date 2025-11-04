"use client"

import { useLocalStorage } from '@/lib/storage'
import type { InventoryItem } from '@/lib/types'
import { useState } from 'react'

const seed: InventoryItem[] = [
  { id: 'm-6061', sku: 'AL-6061-T6', name: 'Aluminum 6061-T6 Extrusion', stock: 1240, unit: 'ft' },
  { id: 'm-304', sku: 'SS-304', name: 'Stainless 304 Sheet 3mm', stock: 320, unit: 'sqm' },
  { id: 'm-suntex', sku: 'FAB-SUNTEX-80', name: 'SunTex 80 Fabric Black', stock: 58, unit: 'rolls' },
]

export default function InventoryPage() {
  const [items, setItems] = useLocalStorage<InventoryItem[]>('inventory', seed)
  const [form, setForm] = useState<InventoryItem>({ id: `i-${Date.now()}`, sku: '', name: '', stock: 0, unit: 'pcs' })

  function add() {
    if (!form.sku || !form.name) return
    setItems([form, ...items])
    setForm({ id: `i-${Date.now()}`, sku: '', name: '', stock: 0, unit: 'pcs' })
  }

  function remove(id: string) {
    setItems(items.filter(i => i.id !== id))
  }

  return (
    <div className="container-max space-y-4">
      <h1 className="heading">Inventory</h1>

      <div className="card p-4">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          <input placeholder="SKU" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} className="bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2" />
          <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2 md:col-span-2" />
          <input type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({ ...form, stock: Number(e.target.value) })} className="bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2" />
          <input placeholder="Unit" value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })} className="bg-space-gray/60 border border-space-steel/50 rounded px-3 py-2" />
          <button onClick={add} className="rounded bg-white/10 hover:bg-white/15 px-3">Add</button>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-gray-400 text-xs uppercase">
            <tr className="text-left">
              <th className="py-2 px-3 font-normal">SKU</th>
              <th className="py-2 px-3 font-normal">Name</th>
              <th className="py-2 px-3 font-normal">Stock</th>
              <th className="py-2 px-3 font-normal">Unit</th>
              <th className="py-2 px-3 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {items.map(i => (
              <tr key={i.id} className="border-t border-space-steel/40">
                <td className="py-2 px-3 text-gray-300">{i.sku}</td>
                <td className="py-2 px-3 text-white">{i.name}</td>
                <td className="py-2 px-3 text-gray-300">{i.stock.toLocaleString()}</td>
                <td className="py-2 px-3 text-gray-300">{i.unit}</td>
                <td className="py-2 px-3 text-right">
                  <button onClick={() => remove(i.id)} className="text-xs text-rose-300 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
