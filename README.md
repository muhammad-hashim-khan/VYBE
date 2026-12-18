# VYBE — A Responsible Social Media Platform

Monorepo for **VYBE** supporting Web (`apps/web`), Android & iOS (`apps/mobile`), and shared TypeScript packages (`packages/*`).

## Prerequisites

- **Node.js** >= 20
- **pnpm** >= 9 (`npm install -g pnpm`)

## Setup

```bash
pnpm install
```

## Development Commands

- **Run all apps:** `pnpm dev`
- **Run Web (Next.js) only:** `pnpm dev:web`
- **Run Mobile (Expo) only:** `pnpm dev:mobile`
- **Typecheck all workspaces:** `pnpm typecheck`
- **Lint all workspaces:** `pnpm lint`
- **Build all workspaces:** `pnpm build`
