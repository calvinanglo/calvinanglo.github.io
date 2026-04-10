import Link from 'next/link'
import type { Project } from '@/lib/projects'

export function ProjectCard({ project }: { project: Project }) {
  const href = project.links.caseStudy ?? project.links.demo ?? '#'
  return (
    <Link
      href={href}
      className="group rounded-xl border border-border p-6 transition hover:bg-accent"
    >
      <h3 className="text-lg font-semibold group-hover:underline">{project.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>
      <ul className="mt-4 space-y-1 text-sm">
        {project.highlights.map((h) => (
          <li key={h} className="text-muted-foreground">
            · {h}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-1">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border px-2 py-0.5 text-xs"
          >
            {t}
          </span>
        ))}
      </div>
    </Link>
  )
}
