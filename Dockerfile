# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=18.20.0

# ---------------------------------------------------------
# Builder Stage
# ---------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS builder

# Set working directory
WORKDIR /build

# Copy dependency files
COPY package.json package-lock.json* ./

# Install all dependencies (including devDependencies for protobuf compilation if needed)
RUN npm ci || npm install

# Copy application files
COPY . .

# Generate protobuf files (if required before runtime)
RUN npm run proto:compile

# ---------------------------------------------------------
# Runtime Stage
# ---------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS runtime

# Set Node environment to production
ENV NODE_ENV=production

WORKDIR /app

# Switch to the non-root 'node' user that comes with the alpine image
USER node

# Copy dependencies and pre-compiled/generated files from the builder
COPY --from=builder --chown=node:node /build/package.json /build/package-lock.json* ./
COPY --from=builder --chown=node:node /build/node_modules ./node_modules
COPY --from=builder --chown=node:node /build/generated ./generated

# In production, we can safely prune devDependencies to keep the image lean
RUN npm prune --production

# Copy application code
COPY --from=builder --chown=node:node /build/index.js ./
COPY --from=builder --chown=node:node /build/handlers ./handlers
COPY --from=builder --chown=node:node /build/middlewares ./middlewares
COPY --from=builder --chown=node:node /build/services ./services
COPY --from=builder --chown=node:node /build/utils ./utils
# If you have protos needed at runtime:
COPY --from=builder --chown=node:node /build/protos ./protos

# Expose the API port (Defaulting to 3000 but config dictates actual binding)
EXPOSE 3000
EXPOSE 8080

# Healthcheck hitting the health endpoint we saw in index.js
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || wget --no-verbose --tries=1 --spider http://localhost:8080/health || exit 1

# Start the application
CMD ["npm", "start"]
