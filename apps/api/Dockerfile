FROM node:22-alpine AS builder
WORKDIR /app

# Copy entire monorepo (web excluded via .dockerignore)
COPY . .

# Install all deps including dev (needed for typescript)
RUN npm ci

# Build the API
RUN npm run build -w apps/api

# ── Production image ──────────────────────────────────────────────────────
FROM node:22-alpine
WORKDIR /app

# Copy package files and install production deps only
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
COPY packages/shared/package*.json ./packages/shared/
RUN npm ci --workspace=apps/api --include-workspace-root --omit=dev

# Copy compiled output
COPY --from=builder /app/apps/api/dist ./apps/api/dist

WORKDIR /app/apps/api
EXPOSE 4000
CMD ["node", "dist/server.js"]
