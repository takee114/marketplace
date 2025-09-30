FROM node:20-bookworm-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 \
    NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# System deps needed by Prisma and Next build helpers
RUN apt-get update -y && apt-get install -y --no-install-recommends openssl \
  && npm i -g pnpm \
  && rm -rf /var/lib/apt/lists/*

# Install dependencies (only production deps later copied to runner)
FROM base AS deps
COPY package*.json ./
# Avoid running postinstall (prisma generate) before schema exists
RUN --mount=type=cache,target=/root/.npm npm install --no-audit --no-fund --ignore-scripts

# Build stage
FROM base AS builder
WORKDIR /app
# Build-time config for Next/Clerk
ARG NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
ENV NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=${NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY:-pk_test_dummy}

COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Generate Prisma client and build Next.js (standalone)
RUN npx prisma generate && npm run build

# Production runtime image
FROM base AS runner
WORKDIR /app

# Create non-root user and set safe HOME and npm cache
RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 --home /home/nextjs nextjs \
  && mkdir -p /home/nextjs
ENV HOME=/home/nextjs \
    NPM_CONFIG_CACHE=/tmp/.npm

# Copy standalone server and static assets for minimal image
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma

# Prisma engines, client, and CLI needed at runtime
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder /app/node_modules/prisma ./node_modules/prisma

USER 1001
EXPOSE 3000
# Apply migrations using local Prisma binary, then start the standalone server
CMD ["sh", "-c", "./node_modules/.bin/prisma migrate deploy && node server.js"]

