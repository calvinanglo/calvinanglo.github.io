import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { getProject } from '@/lib/projects'
import { getCaseStudy, listCaseStudySlugs } from '@/lib/mdx'

export async function generateStaticParams() {
  const slugs = await listCaseStudySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  return { title: project?.title ?? 'Case study' }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  const study = await getCaseStudy(slug)
  if (!project) notFound()

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <h1 className="text-4xl font-bold">{project.title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{project.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1">
          {project.tech.map((t) => (
            <span key={t} className="rounded-full border border-border px-2 py-0.5 text-xs">
              {t}
            </span>
          ))}
        </div>
      </header>

      {study ? (
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <MDXRemote
            source={study.body}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug, rehypeHighlight],
              },
            }}
          />
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Highlights</h2>
          <ul className="space-y-2 text-muted-foreground">
            {project.highlights.map((h) => (
              <li key={h}>· {h}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  )
}
