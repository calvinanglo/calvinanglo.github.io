import Link from 'next/link'
import { Suspense } from 'react'
import { PROJECTS } from '@/lib/projects'
import { ProjectCard } from '@/components/project-card'
import { LatestArticles } from '@/components/latest-articles'

export default function HomePage() {
  const featured = PROJECTS.filter((p) => p.featured)
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Full-stack engineer shipping AI-powered products.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          I build production Next.js + Supabase systems with pgvector RAG, Stripe subscriptions,
          and real observability. Based in Canada.
        </p>
        <div className="mt-10 flex gap-4">
          <Link
            href="/projects"
            className="rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground"
          >
            See projects
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-border px-5 py-3 font-medium"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="text-2xl font-semibold">Featured work</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <Suspense>
        <LatestArticles />
      </Suspense>
    </>
  )
}
