# Architecture

## Overview

```
WordPress (CMS)  ──WPGraphQL──►  Next.js (Presentation)
     │                                │
     ├── ACF fields                   ├── SSG / ISR
     ├── save_post hook               ├── /api/revalidate
     └── Docker :8080                 └── Docker :3000
```

## WordPress Layer

| Piece | Role |
|-------|------|
| `wordpress/mu-plugins/headless-starter.php` | CORS, ACF example, revalidation webhook |
| `wordpress/scripts/setup.sh` | WP-CLI bootstrap: WPGraphQL, ACF, sample post |
| `wordpress/acf-json/` | Version-controlled ACF field groups |

## Next.js Layer

| Path | Role |
|------|------|
| `src/lib/graphql/client.ts` | Typed fetch wrapper with ISR `revalidate` |
| `src/lib/graphql/queries.ts` | All GraphQL documents — extend here |
| `src/lib/services/content.ts` | Content access layer — your main extension point |
| `src/app/api/revalidate/route.ts` | On-demand ISR invalidation |
| `starter.config.ts` | Site metadata & branding |

## Data Flow

1. Next.js page calls `content.ts` service
2. Service runs GraphQL query via `fetchGraphQL`
3. Response cached with ISR (`REVALIDATE_SECONDS`)
4. Editor publishes in WordPress → `save_post` → POST `/api/revalidate`
5. Next.js revalidates affected paths immediately
