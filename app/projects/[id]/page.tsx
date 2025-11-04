"use client"

import { useParams } from 'next/navigation'
import ProjectForm from '@/components/ProjectForm'

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>()
  const id = params.id as string
  return (
    <div className="container-max">
      <ProjectForm id={id} />
    </div>
  )
}
