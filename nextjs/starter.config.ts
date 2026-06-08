export const starterConfig = {
  name: 'Headless WP + Next.js Starter',
  description:
    'Production-ready decoupled WordPress boilerplate with WPGraphQL, ACF, SSG/ISR, and on-demand revalidation.',
  author: {
    name: 'Midas Moradi',
    url: 'https://github.com/midasmoradi',
  },
  links: {
    github: 'https://github.com/midasmoradi/headless-wp-nextjs-starter',
    docs: 'https://github.com/midasmoradi/headless-wp-nextjs-starter#readme',
  },
  features: [
    'WPGraphQL + ACF',
    'Next.js 14 App Router',
    'SSG / ISR',
    'On-demand revalidation',
    'Docker Compose',
    'TypeScript',
  ],
} as const;
