# Customization Guide

## 1. Rename the project

Update `nextjs/starter.config.ts` and `.env` values (`WP_SITE_TITLE`, `HEADLESS_FRONTEND_URL`).

## 2. Add ACF fields

1. Edit field group in `wordpress/mu-plugins/headless-starter.php` or export to `wordpress/acf-json/`
2. Set `show_in_graphql` and `graphql_field_name`
3. Extend `src/lib/types/index.ts`
4. Add fields to queries in `src/lib/graphql/queries.ts`

## 3. Add a new content type

```ts
// src/lib/graphql/queries.ts
export const GET_PROJECTS = `query { projects { nodes { title slug } } }`;

// src/lib/services/content.ts
export async function getProjects() { ... }
```

Create `src/app/projects/page.tsx` with `export const revalidate = 60`.

## 4. On-demand revalidation

Ensure `REVALIDATE_SECRET` matches in:

- Root `.env`
- `docker-compose.yml` WordPress `HEADLESS_REVALIDATE_SECRET`
- Next.js `REVALIDATE_SECRET`

WordPress sends paths on `save_post` automatically. Add custom paths in the mu-plugin hook.

## 5. Production WordPress URL

```env
WORDPRESS_GRAPHQL_URL=https://cms.yoursite.com/graphql
NEXT_PUBLIC_WORDPRESS_URL=https://cms.yoursite.com
```
