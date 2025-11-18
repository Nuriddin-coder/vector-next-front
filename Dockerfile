# Dependencies stage
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
# Copy dependency files
COPY package.json package-lock.json ./
# Install dependencies with optimizations
RUN npm install --legacy-peer-deps --prefer-offline --no-audit --no-fund && \
    npm cache clean --force

# Build stage  
FROM node:20-alpine AS builder
WORKDIR /app
# Copy dependencies from previous stage
COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json ./
# Copy source code
COPY . .
# Set environment variables for build
ENV NEXT_PUBLIC_BASE_URL=https://api.vector-taxi.uz/api
ENV NEXT_PUBLIC_IMAGE_URL=https://vector-web.storage.pro-data.tech/
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_OPTIONS="--max-old-space-size=4096"
# Build with optimizations
RUN npm run build

# Production stage
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=6565

# Install runtime dependencies
RUN apk add --no-cache wget && \
    addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy built application files
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 6565

CMD ["node", "server.js"]
