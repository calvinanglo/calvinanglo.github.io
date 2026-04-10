import type { MetadataRoute } from 'next'
import { PROJECTS } from '@/lib/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://calvinanglo.dev'
  const now = new Date()
  return [
    { url: `${base}/`, lastModified: now, priority: 1 },
    { url: `${base}/projects`, lastModified: now, priority: 0.8 },
    { url: `${base}/blog`, lastModified: now, priority: 0.6 },
    { url: `${base}/contact`, lastModified: now, priority: 0.5 },
    ...PROJECTS.map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: now,
      priority: 0.7,
    })),
  ]
}
