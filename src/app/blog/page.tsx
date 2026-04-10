import { LatestArticles } from '@/components/latest-articles'

export const metadata = { title: 'Blog' }

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold">Blog</h1>
      <p className="mt-2 text-muted-foreground">
        Posts mirrored from my knowledge base via its public API.
      </p>
      <div className="mt-8">
        <LatestArticles limit={20} />
      </div>
    </div>
  )
}
