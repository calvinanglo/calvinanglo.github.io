export interface Project {
  slug: string
  title: string
  tagline: string
  tech: string[]
  highlights: string[]
  links: { demo?: string; repo?: string; caseStudy?: string }
  featured: boolean
}

export const PROJECTS: Project[] = [
  {
    slug: 'applyagent',
    title: 'ApplyAgent',
    tagline: 'AI job-search command center for IT and security professionals.',
    tech: ['Next.js 16', 'React 19', 'Supabase', 'Anthropic SDK', 'Stripe', 'Vercel'],
    highlights: [
      'Streaming RAG job evaluation with ephemeral prompt caching',
      'Atomic credit metering via Postgres SELECT FOR UPDATE',
      'Stripe webhook idempotency with upsert-on-conflict',
    ],
    links: { demo: 'https://applyagent.ca', caseStudy: '/projects/applyagent' },
    featured: true,
  },
  {
    slug: 'knowledge-base',
    title: 'Knowledge Base',
    tagline: 'Dev-focused second brain with hybrid search and cited RAG answers.',
    tech: ['Next.js 16', 'pgvector', 'Voyage AI', 'Anthropic SDK', 'Stripe'],
    highlights: [
      'Hybrid search: tsvector + pgvector HNSW fused via Reciprocal Rank Fusion (k=60)',
      'SECURITY DEFINER match function enforces premium visibility server-side',
      'Heading-aware MDX chunker with 50-token overlap for context preservation',
    ],
    links: { caseStudy: '/projects/knowledge-base' },
    featured: true,
  },
  {
    slug: 'petmeet',
    title: 'PetMeet',
    tagline: 'Tinder-for-pets with PostGIS matching and Supabase Realtime chat.',
    tech: ['Next.js 16', 'PostGIS', 'Supabase Realtime', 'Web Push', 'Stripe'],
    highlights: [
      'Single-query PostGIS candidate ranking with ST_DWithin + GiST index',
      'Mutual-match creation via Postgres trigger with canonical ID ordering',
      'RLS-enforced Realtime subscriptions — no server-side filtering required',
    ],
    links: { caseStudy: '/projects/petmeet' },
    featured: true,
  },
  {
    slug: 'iam-homelab',
    title: 'IAM Homelab',
    tagline: 'Production-style identity stack: Keycloak, LDAP, MFA, SSO federation.',
    tech: ['Keycloak', 'OpenLDAP', 'Docker Compose', 'Terraform'],
    highlights: [
      'SSO federation across 4 sample services via OIDC',
      'TOTP MFA enforcement with recovery-code flow',
      'Infra reproducible from a single `terraform apply`',
    ],
    links: { caseStudy: '/projects/iam-homelab' },
    featured: false,
  },
  {
    slug: 'wazuh-siem',
    title: 'Wazuh SIEM Lab',
    tagline: 'End-to-end detection lab: Sysmon → Wazuh → MITRE ATT&CK alerts.',
    tech: ['Wazuh', 'Sysmon', 'Elastic', 'MITRE ATT&CK'],
    highlights: [
      'Custom decoders and rules for Sysmon event IDs 1/3/11',
      'ATT&CK-tagged alerts mapped to T1059, T1055, T1547',
      'Docker-compose stack deploys in under 2 minutes',
    ],
    links: { caseStudy: '/projects/wazuh-siem' },
    featured: false,
  },
]

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
