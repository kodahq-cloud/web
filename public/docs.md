# Koda API — Documentation & Quickstart

> Last updated: December 15, 2026

Koda API is a native desktop API development, mocking, and testing suite for macOS, Windows, and Linux with under 20 MB idle RAM usage. Workspaces, collections, environments, and secrets are stored locally on your device so engineering teams can work 100% offline without mandatory cloud login, and optionally enable Zero-Knowledge encrypted team sync via Koda Cloud.

## 1. Installation & Supported Platforms

Download the latest native installer from [https://kodahq.cloud/koda-api#download](https://kodahq.cloud/koda-api#download) or [https://kodahq.cloud/koda-api/versions](https://kodahq.cloud/koda-api/versions):

- **macOS**: Apple Silicon & Intel (`.dmg` / `.pkg`) — Open the `.dmg` and drag Koda API to Applications, or run the `.pkg` installer.
- **Windows**: Windows 10 / 11 64-bit (`.exe` / `.msi`) — Run the `.exe` setup wizard or deploy the `.msi` package.
- **Linux**: Debian/Ubuntu (`.deb`), AppImage & Tarball — Install via `dpkg`/`apt` for `.deb`, `chmod +x` for AppImage, or extract the tarball archive.

## 2. How to Migrate from Postman & cURL

1. Export your existing collection or environment from Postman as a JSON file, or copy a cURL command.
2. Open Koda API and click **Import** in your local workspace.
3. Select the Postman Collection JSON or paste the raw cURL command directly.
4. Review auto-generated headers, path parameters, and scoped environment variables (`{{baseUrl}}`), then execute immediately.

## 3. Starting a Local Mock Server

1. Open any collection or folder in your Koda API workspace.
2. Switch to the **Local Mock Server** tab and choose a custom local port.
3. Define stubbed HTTP status codes, headers, and JSON response bodies.
4. Start the server in one click. Edits to mock routes apply immediately with zero restarts, 100% offline.

## 4. Supported Protocols & Testing

- **HTTP / REST**: Full request builder, header inspection, cookies, and auth helpers.
- **GraphQL**: Query, mutation, and variable editing inside the unified workspace.
- **gRPC**: Service invocation and protobuf payload testing.
- **WebSocket & SSE**: Real-time bidirectional WebSocket and Server-Sent Events (SSE) streams.
- **Automated Test Runner**: Pre-request scripts, assertions, Functional & Load Test modes, and Test Flow Graph.

## 5. Local-First Storage & Encryption

By default, Koda API keeps all collections, environments, and API secrets strictly on your local disk. When you upgrade to Pro or Enterprise and enable Koda Cloud sync, payloads are protected with client-side Zero-Knowledge Encryption (RSA-4096 & AES-256) and granular role-based access controls.

## Links

- Koda Hub: https://kodahq.cloud/
- Koda API: https://kodahq.cloud/koda-api
- Global Comparison: https://kodahq.cloud/koda-api/compare
- Pricing (Markdown): https://kodahq.cloud/pricing.md
- Releases & Downloads: https://kodahq.cloud/koda-api/versions
- GitHub: https://github.com/kodahq-cloud
