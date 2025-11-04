"use client"

import { type Icon as LucideIcon } from 'lucide-react'
import clsx from 'clsx'

export default function StatCard({ icon: Icon, label, value, trend }: { icon: LucideIcon, label: string, value: number, trend?: number }) {
  const trendPositive = (trend ?? 0) >= 0
  return (
    <div className="card p-4">
      <div className="text-xs uppercase tracking-widest text-gray-400">{label}</div>
      <div className="mt-2 flex items-end justify-between">
        <div className="text-2xl font-semibold text-white">{value}</div>
        <Icon size={20} className="text-space-silver" />
      </div>
      {trend !== undefined && (
        <div className={clsx('mt-2 text-xs', trendPositive ? 'text-emerald-400' : 'text-rose-400')}>
          {trendPositive ? '+' : ''}{trend}% this week
        </div>
      )}
    </div>
  )
}
