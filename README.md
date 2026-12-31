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

## Production on Ubuntu

Install [Docker Engine](https://docs.docker.com/engine/install/ubuntu/) and the Compose plugin, then clone the repo on the server:

```bash
git clone https://github.com/apelayo0608/portfolio-new.git
cd portfolio-new
cp .env.example .env
```

Set a strong `POSTGRES_PASSWORD` in `.env`. Set `WEB_PORT=80` when this machine should serve the site on port 80. Compose builds the production images (nginx for the site, Node for the API) and starts them:

```bash
docker compose up -d --build --wait
```

Open `http://<server>:${WEB_PORT}`. On start, the API runs migrations and loads `content/index.ts`. Postgres is bound to `127.0.0.1:5432` only. Containers restart after a reboot.

To update: `git pull`, then `docker compose up -d --build --wait`. `.env` stays on the server; git does not overwrite it.

The web build prerenders the homepage and every project from `content/index.ts`, including social metadata, canonical URLs and a sitemap. Rebuild the web image when changing content; seeding the API alone does not update crawler-visible HTML. Unknown URLs return a real 404 with a rendered error page. `/favicon.ico` redirects to the SVG icon.

nginx redirects `www.adrianpelayo.com` to `https://adrianpelayo.com` and sends CSP, Permissions-Policy and the existing security headers on pages and assets. The TLS proxy must preserve the original Host and set `X-Forwarded-Proto: https` for HTTPS requests to enable the one-year HSTS header. HSTS deliberately applies only to this host. Keep the existing HTTP-to-HTTPS redirect at the edge. If Cloudflare injects scripts (for example Rocket Loader or Web Analytics), disable injection or explicitly allow the necessary script and connection origins in the CSP.

## GitHub Pages

The repository's Pages workflow builds the static portfolio on each push to
`main`. It uses the content snapshot and the public assets in this repository
only; no API, database, or server secrets are needed. The site's Pages address
is https://adrianpelayo.com/ when the custom domain is configured. The GitHub
Pages workflow reads the site's base path automatically, and the existing Docker
build and canonical production URLs remain unchanged.

To test the Pages build locally: `npm ci -w apps/web --include-workspace-root=false`,
then `npm run build:pages -w apps/web`. Serve `apps/web/dist` at the
`/portfolio-new/` path. For a custom domain, use `PAGES_BASE_PATH='' npm run build:pages -w apps/web` and serve at the root. The workflow publishes only that directory.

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
npm run video:render -- secure-saver greenwoods # render specific ones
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
