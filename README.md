# Portfolio

Personal site at [calvinanglo.dev](https://calvinanglo.dev). Built on the same stack as my production SaaS so the site *is* a demo of the stack.

## Stack

- Next.js 16 (App Router, RSC, ISR)
- React 19, TypeScript strict
- Tailwind v4 + shadcn/ui
- MDX case studies via `next-mdx-remote`
- Resend for the contact form
- Vitest + Playwright, Lighthouse CI gated at 95+

## What's interesting

**The `/blog` route and the homepage's "latest writing" block are server components that fetch `/api/v1/posts` from my knowledge base project with `revalidate: 3600`.** Publishing a post in the knowledge base updates the portfolio within an hour, no redeploy. Projects interoperate rather than sitting in isolation.

## Local dev

```bash
npm install
cp .env.example .env.local
npm run dev
```
