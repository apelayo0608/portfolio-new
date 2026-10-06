FROM node:22-alpine AS build
WORKDIR /repo
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY video/package.json video/
RUN npm ci -w apps/api --include-workspace-root=false
COPY content content
COPY apps/api apps/api
# prisma generate reads this from the schema; it does not connect.
ENV DATABASE_URL="postgresql://portfolio:portfolio@db:5432/portfolio?schema=public"
RUN npm run build -w apps/api && mkdir -p apps/api/node_modules

FROM node:22-alpine
WORKDIR /repo
ENV NODE_ENV=production
ENV PATH="/repo/apps/api/node_modules/.bin:/repo/node_modules/.bin:$PATH"
RUN apk add --no-cache openssl
COPY --from=build /repo/node_modules node_modules
COPY --from=build /repo/apps/api/node_modules apps/api/node_modules
COPY --from=build /repo/apps/api/dist apps/api/dist
COPY --from=build /repo/apps/api/prisma apps/api/prisma
COPY --from=build /repo/apps/api/package.json apps/api/
WORKDIR /repo/apps/api
EXPOSE 4000
CMD ["sh", "-c", "prisma migrate deploy && node dist/seed.js && node dist/index.js"]
