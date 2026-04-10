import { readFile, readdir } from 'fs/promises'
import { join } from 'path'
import matter from 'gray-matter'

const CONTENT_DIR = join(process.cwd(), 'content', 'case-studies')

export interface CaseStudy {
  slug: string
  title: string
  summary: string
  published: string
  tech: string[]
  body: string
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  try {
    const raw = await readFile(join(CONTENT_DIR, `${slug}.mdx`), 'utf8')
    const { data, content } = matter(raw)
    return {
      slug,
      title: data.title ?? slug,
      summary: data.summary ?? '',
      published: data.published ?? '',
      tech: data.tech ?? [],
      body: content,
    }
  } catch {
    return null
  }
}

export async function listCaseStudySlugs(): Promise<string[]> {
  try {
    const files = await readdir(CONTENT_DIR)
    return files.filter((f) => f.endsWith('.mdx')).map((f) => f.replace(/\.mdx$/, ''))
  } catch {
    return []
  }
}
