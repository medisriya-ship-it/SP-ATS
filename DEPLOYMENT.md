# Deployment Guide

## Frontend

Deploy `apps/web` to Vercel or Netlify.

Required environment variable:

```bash
NEXT_PUBLIC_API_URL=https://your-api.example.com
```

## Backend

Deploy `apps/api` to Render, Railway, Fly.io, Azure App Service, AWS ECS, or any Node.js cloud runtime.

Required environment variables:

```bash
DATABASE_URL=postgresql://...
JWT_SECRET=strong-production-secret
PORT=4000
```

## Database

Use a managed PostgreSQL instance such as Supabase, Neon, Railway, Render Postgres, AWS RDS, or Azure Database for PostgreSQL.

Production migration flow:

```bash
npm install
npm run db:generate
npx prisma migrate deploy
```

Seed demo data only in non-production environments:

```bash
npm run db:seed
```

## Cloud Notes

- Vercel/Netlify builds from `apps/web`.
- API health check is `GET /health`.
- CORS is controlled by `WEB_ORIGIN` in production.
- AI endpoints are placeholders designed for OpenAI, Azure OpenAI, or an internal model gateway.
