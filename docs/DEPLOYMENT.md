# Deployment

## Docker (recommended for local / staging)

```bash
cp .env.example .env
docker compose up --build -d
```

## Vercel + managed WordPress

1. Deploy Next.js to Vercel from `nextjs/` directory
2. Set environment variables in Vercel dashboard
3. Point WordPress `HEADLESS_FRONTEND_URL` to production frontend URL
4. Set matching `REVALIDATE_SECRET` on both sides

## Build frontend only

```bash
cd nextjs
npm install
npm run build
npm start
```

## Checklist

- [ ] Change default admin password
- [ ] Rotate `REVALIDATE_SECRET`
- [ ] Set `GRAPHQL_DEBUG` to false in production WordPress
- [ ] Configure CDN for Next.js static assets
- [ ] Restrict `/api/revalidate` to WordPress server IP if possible
