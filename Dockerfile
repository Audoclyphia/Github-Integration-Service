# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=18.20.0

# ---------------------------------------------------------
# Dependencies Stage
# ---------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./

RUN --mount=type=cache,target=/root/.npm \
    npm ci

# ---------------------------------------------------------
# Build Stage
# ---------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS build
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run proto:compile

# ---------------------------------------------------------
# Runtime Stage
# ---------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS runtime
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000

COPY package.json package-lock.json ./
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/generated ./generated
COPY --from=build --chown=node:node /app/index.js ./index.js
COPY --from=build --chown=node:node /app/handlers ./handlers
COPY --from=build --chown=node:node /app/middlewares ./middlewares
COPY --from=build --chown=node:node /app/services ./services
COPY --from=build --chown=node:node /app/utils ./utils
COPY --from=build --chown=node:node /app/protos ./protos

USER node

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:5000/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["npm", "start"]