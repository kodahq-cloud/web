# Koda Web (`github.com/kodahq-cloud/web`)

Official website, product hub, and release portal for **Koda** (`kodahq.cloud`) — local-first native desktop developer tools including **Koda API**, **Koda DB**, and **Koda Term**.

## Architecture

- **Next.js (App Router, SSR)**: Built with Bun. All release data (`/` and `/versions`) is fetched **server-side (SSR)** with `cache: "no-store"`:
  - **SSR (Server-only)**: Uses `KODA_API_INTERNAL_URL` (e.g. `http://api:8080` inside Docker network) and falls back to `KODA_API_URL` (`https://api.kodahq.cloud`), so SSR can call the backend container directly without public round-trips.
  - **CSR (Browser-only, e.g. download tracking)**: Uses `NEXT_PUBLIC_API_URL` (`https://api.kodahq.cloud`), or falls back to `/api/*` via the Go router if unset.
- **Lightweight Go Router (`router/`)**: Pure Go `net/http` reverse proxy with zero external dependencies (`FlushInterval: -1` for streaming/SSE support):
  - `/health` → router health check
  - `/api/*` → proxies to `https://api.kodahq.cloud/*`
  - `/*` → proxies to Next.js SSR server (`http://127.0.0.1:3000`)

## Development

```bash
# 1. Start Next.js with Bun
bun install
bun run dev

# 2. Start the Go router (in another terminal)
cd router
go run .
```

## Production

```bash
bun run build
bun run start

# Build & run Go router
cd router
go build -o koda-router .
./koda-router
```
