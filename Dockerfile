# syntax=docker/dockerfile:1

# Stage 1: Build lightweight Go router
FROM golang:1.26-alpine AS go-builder

WORKDIR /src
COPY router/go.mod ./
COPY router/ ./
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-w -s" -o /out/koda-router .

# Stage 2: Build Next.js SSR app with Bun
FROM oven/bun:1-alpine AS next-builder

WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

# Stage 3: Final minimal runtime image
FROM oven/bun:1-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=127.0.0.1
ENV ROUTER_ADDR=:8080
ENV NEXT_UPSTREAM_URL=http://127.0.0.1:3000
ENV API_UPSTREAM_URL=https://api.kodahq.cloud

COPY --from=next-builder /app/.next/standalone ./
COPY --from=next-builder /app/.next/static ./.next/static
COPY --from=next-builder /app/public ./public
COPY --from=go-builder /out/koda-router /app/koda-router
COPY docker-entrypoint.sh /app/docker-entrypoint.sh

RUN addgroup -S app && adduser -S -G app app && chown -R app:app /app && chmod +x /app/docker-entrypoint.sh

USER app

EXPOSE 8080

ENTRYPOINT ["/app/docker-entrypoint.sh"]
