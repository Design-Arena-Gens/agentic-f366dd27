import StatCard from '@/components/StatCard'
import ProjectMiniTable from '@/components/ProjectMiniTable'
import { Rocket, Factory, Wrench, ClipboardList } from 'lucide-react'
import { getDashboardStats, getRecentProjects } from '@/lib/data'

export default function Page() {
  const stats = getDashboardStats()
  const recent = getRecentProjects(5)

  return (
    <div className="container-max space-y-6">
      <h1 className="heading">Mission Control</h1>
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={Rocket} label="Active Projects" value={stats.activeProjects} trend={6} />
        <StatCard icon={Factory} label="In Fabrication" value={stats.inFabrication} trend={-2} />
        <StatCard icon={Wrench} label="On Site" value={stats.onSite} trend={3} />
        <StatCard icon={ClipboardList} label="Backlog" value={stats.backlog} trend={1} />
      </section>

      <section className="card p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm tracking-widest text-gray-400 uppercase">Recent Projects</h2>
        </div>
        <ProjectMiniTable items={recent} />
      </section>
    </div>
  )
}
