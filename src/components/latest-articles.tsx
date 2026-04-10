interface Post {
  id: string
  slug: string
  title: string
  excerpt: string | null
  published_at: string | null
}

const KB_API = process.env.NEXT_PUBLIC_KNOWLEDGE_BASE_API || 'https://knowledge-base.app'

/**
 * Server component — fetches the public feed from the Knowledge Base project.
 * ISR via `next: { revalidate }` so publishing in KB updates the portfolio
 * without a redeploy. Gracefully degrades to nothing if the feed is down.
 */
export async function LatestArticles({ limit = 4 }: { limit?: number }) {
  let posts: Post[] = []
  try {
    const res = await fetch(`${KB_API}/api/v1/posts?limit=${limit}`, {
      next: { revalidate: 3600 },
    })
    if (res.ok) {
      const body = await res.json()
      posts = body.posts ?? []
    }
  } catch {
    // swallow — render nothing rather than breaking the page
  }

  if (posts.length === 0) return null

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="text-2xl font-semibold">Latest writing</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Pulled from my knowledge base via its public API.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {posts.map((p) => (
          <li key={p.id} className="rounded-xl border border-border p-4 hover:bg-accent">
            <a href={`${KB_API}/posts/${p.slug}`} target="_blank" rel="noreferrer">
              <h3 className="font-medium">{p.title}</h3>
              {p.excerpt && <p className="mt-1 text-sm text-muted-foreground">{p.excerpt}</p>}
              {p.published_at && (
                <p className="mt-2 text-xs text-muted-foreground">
                  {new Date(p.published_at).toLocaleDateString()}
                </p>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
