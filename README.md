# Adrian Pelayo · Portfolio

Personal portfolio: **React + Tailwind** front end, **Express + Prisma** API, **PostgreSQL** content store, all shipped with **Docker**. Every project has an animated demo video built with **Remotion**.

```
apps/web   React 19 + Vite + Tailwind v4 + Framer Motion + TanStack Query
apps/api   Express 5 + Prisma + PostgreSQL (read-only content API)
video/     Remotion project that renders the six project demo videos
content/   ← all text content lives here (profile, skills, experience, projects)
```

## Run with Docker

```bash
cp .env.example .env   # then set a strong POSTGRES_PASSWORD
docker compose up --build
```

Open http://localhost:8080. On start, the API runs migrations and then syncs the database from `content/index.ts`.

## Local development

Requires Node 22+ and Docker (for Postgres).

```bash
npm install
npm run db:up        # starts PostgreSQL on 127.0.0.1:5432
npm run db:migrate   # applies Prisma migrations
npm run db:seed      # loads content/index.ts into the database
npm run dev          # API on :4000, web on :5173 (proxies /api)
```

## Editing content

Edit **`content/index.ts`**, then run `npm run db:seed` (or restart the Docker stack). Projects, skills, experience and the profile are all there. Search the file for `TODO` to find fields to confirm: years, companies, resume link and skill levels.

## Demo videos

Each video is a ~42s, 1080p animation: title, problem, four feature scenes with mock UI, architecture and tech stack. The mock screens use **fake data only**; no client data or real screenshots are included.

```bash
npm run video:studio                          # preview and tweak in Remotion Studio
npm run video:render                          # render all six → apps/web/public/videos
npm run video:render -- secure-saver sparklms # render specific ones
```

Mock screens live in `video/src/mocks/<slug>.tsx`, and the shared scenes in `video/src/scenes.tsx`.

## API

| Method | Path | Description |
|---|---|---|
| GET | `/api/healthz` | Health check (DB ping) |
| GET | `/api/profile` | Profile + social links |
| GET | `/api/projects` | All projects |
| GET | `/api/projects/:slug` | One project |
| GET | `/api/skills` | Skills |
| GET | `/api/experience` | Experience timeline |
