# Contributing

## Setup

```bash
cp .env.example .env
docker compose up --build
```

## Guidelines

- Keep GraphQL queries in `nextjs/src/lib/graphql/queries.ts`
- Add content accessors to `nextjs/src/lib/services/content.ts`
- Document new extension points in `docs/CUSTOMIZATION.md`
