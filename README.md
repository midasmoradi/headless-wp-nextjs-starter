# Headless WP + Next.js Starter

[![Use this template](https://img.shields.io/badge/Use_this_template-2ea44f?style=for-the-badge)](https://github.com/midasmoradi/headless-wp-nextjs-starter/generate)
[![WordPress](https://img.shields.io/badge/WordPress-6.7-blue.svg)](https://wordpress.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black.svg)](https://nextjs.org/)
[![WPGraphQL](https://img.shields.io/badge/WPGraphQL-2.1-E10098.svg)](https://www.wpgraphql.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED.svg)](https://docs.docker.com/compose/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

![Headless WP Next.js Starter](docs/preview.svg)

**Production-ready decoupled WordPress boilerplate** — clone once, ship headless sites fast. Built for developers who repeat WPGraphQL + Next.js setups and want a professional, star-worthy starter.

> **Author:** [Midas Moradi](https://github.com/midasmoradi) · Also see the full demo: [headless-wp-blog](https://github.com/midasmoradi/headless-wp-blog)

## Why this starter?

| Problem | This starter |
|---------|--------------|
| Rebuilding WPGraphQL + ACF setup every project | Pre-wired Docker + WP-CLI bootstrap |
| Scattered GraphQL queries in components | Centralized `queries.ts` + `content.ts` service layer |
| Stale ISR cache after CMS edits | WordPress `save_post` → `/api/revalidate` webhook |
| No clear extension points | Documented architecture + `starter.config.ts` |

## Stack

```
┌──────────────┐   GraphQL    ┌─────────────────┐
│  WordPress   │ ──────────► │  Next.js 14     │
│  WPGraphQL   │             │  SSG + ISR      │
│  ACF         │ ◄────────── │  Revalidate API │
└──────────────┘  webhook    └─────────────────┘
```

- **CMS:** WordPress 6.7, WPGraphQL, ACF, WPGraphQL for ACF
- **Frontend:** Next.js 14 App Router, TypeScript, ISR
- **DevOps:** Docker Compose, WP-CLI auto-setup
- **DX:** GraphQL health check on starter home page

## Quick Start

```bash
git clone https://github.com/midasmoradi/headless-wp-nextjs-starter.git my-headless-site
cd my-headless-site
cp .env.example .env
docker compose up --build
```

| Service | URL |
|---------|-----|
| **Starter UI** | http://localhost:3000 |
| **WordPress Admin** | http://localhost:8080/wp-admin |
| **GraphQL** | http://localhost:8080/graphql |

Default credentials: `admin` / `admin` — change in `.env` before first run.

### Local Next.js dev (without Docker frontend)

```bash
cd nextjs
cp .env.example .env.local
npm install
npm run dev
```

## Project Structure

```
headless-wp-nextjs-starter/
├── docker-compose.yml
├── wordpress/
│   ├── mu-plugins/headless-starter.php   # CORS, ACF, revalidation
│   └── scripts/setup.sh                  # One-shot WP-CLI bootstrap
├── nextjs/
│   ├── starter.config.ts                 # Branding & metadata
│   └── src/
│       ├── lib/graphql/                  # Client + queries
│       ├── lib/services/content.ts       # ← extend here
│       └── app/
│           ├── page.tsx                  # Starter dashboard
│           ├── posts/[slug]/             # Example post routes
│           ├── [slug]/                   # Example WP pages + ACF
│           └── api/revalidate/           # On-demand ISR
└── docs/
    ├── ARCHITECTURE.md
    ├── CUSTOMIZATION.md
    └── DEPLOYMENT.md
```

## Example: fetch posts

```ts
import { getPosts } from '@/lib/services/content';

export const revalidate = 60;

export default async function Page() {
  const posts = await getPosts();
  return <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

## On-demand Revalidation

When an editor publishes in WordPress, the mu-plugin calls:

```
POST /api/revalidate
X-Headless-Secret: <REVALIDATE_SECRET>
{ "paths": ["/", "/posts", "/posts/my-slug"] }
```

Set the same secret in `.env` on both sides.

## Customize

See [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md) for ACF fields, new CPTs, and production URLs.

## Related Projects

| Repo | Purpose |
|------|---------|
| [headless-wp-blog](https://github.com/midasmoradi/headless-wp-blog) | Full blog demo with Lighthouse scores |
| [wp-enterprise-theme-starter](https://github.com/midasmoradi/wp-enterprise-theme-starter) | Monolithic enterprise theme |
| [theme-quality-inspector](https://github.com/midasmoradi/theme-quality-inspector) | ThemeForest QA plugin |

## License

MIT — see [LICENSE](LICENSE).
