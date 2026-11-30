# File Upload

Bun and Turborepo run a React, Vite, and Tailwind frontend and a Hono API with tRPC. Prisma connects to a single local SQLite file.

## Start locally

Use Bun 1.4.3 and run these commands from the repository root.

```sh
bun install
bun run dev
```

The frontend runs at [localhost:5173](http://localhost:5173) and the API at [localhost:4000](http://localhost:4000). The page's **Check connection** button calls the API through tRPC and verifies SQLite. To start the apps in separate terminals, run `bun run dev:server:local` and `bun run dev:web:local`.

```sh
bun run check-connection
bun run lint
bun run typecheck
bun run build
```

`check-connection` generates Prisma Client, executes `SELECT 1`, and exits with status 1 if the connection fails. The first successful connection creates `local.sqlite` at the repository root. The Prisma schema has zero models and the database starts with zero tables. After adding models, run `bun run db:migrate --name <name>` to create a migration and `bun run db:generate` to refresh Prisma Client.

## Environment

Local defaults work with the environment files absent or blank. To override settings, copy the blank templates to `apps/server/.env.local`, `apps/web/.env.local`, or `operator/.env` as needed. Shell variables take precedence over values in the corresponding local file.

- `VANTAGE_SERVER_HOST`, `VANTAGE_SERVER_PORT`, and `VANTAGE_RUN_MODE` configure the server listener.
- `VANTAGE_WEB_ORIGIN` sets the browser origin allowed by the API. `VITE_API_ORIGIN` sets the frontend's API origin at dev or build time.
- `DATABASE_URL` sets the runtime database file. Relative SQLite URLs such as `file:./local.sqlite` resolve from the repository root.
- `OPERATOR_DATABASE_URL` overrides the Prisma CLI URL. Leave it blank to use the runtime database file, or point it at that same file explicitly.
- The server template reserves the reference project's Azure, Entra, Foundry, Application Insights, and Redis variable names for future work.

## Workspaces

| Workspace | Role |
| --- | --- |
| `apps/web` | React frontend, Tailwind styles, and typed tRPC client |
| `apps/server` | Hono HTTP server, tRPC router, and `GET /health` |
| `packages/db` | Prisma schema, SQLite adapter, and client factory |
| `packages/ui` | Shared React components |
| `packages/typescript-config` | Shared TypeScript configurations |
| `packages/azure-integration` | Empty workspace reserved for Azure integration |
