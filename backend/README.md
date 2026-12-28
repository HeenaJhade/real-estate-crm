# Realestate CRM API

Node.js 24, TypeScript, Express 5 and Prisma 7 with MySQL. The Prisma MariaDB driver adapter connects to the MySQL server using the MySQL protocol.

## Local setup

1. Run `npm ci` on a fresh checkout. Copy `.env.example` to `.env` if missing.
2. Run `npm run db:generate` and `npm run dev`. The default port is 4000 and CORS allows the Vite origin http://localhost:5173.
3. Open http://localhost:4000/api/v1/health to verify that the process is running.

## Connect MySQL

Use a dedicated empty database named `realestate_crm` and an account with permission to apply the migration. Uncomment DATABASE_URL in the local .env file and set your own URL. Percent-encode special characters in credentials. Keep .env private.

```dotenv
DATABASE_URL="mysql://crm_user:YOUR_PASSWORD@127.0.0.1:3306/realestate_crm"
```

Run `npm run db:deploy` to apply the included migration, then restart the server. GET /api/v1/health/ready runs SELECT 1 and returns 200 when connected or 503 if unavailable. It does not check table definitions. The Lead model is a starter schema. The frontend still uses demo data.

For schema changes on a development database use `npm run db:migrate -- --name change_name` then `npm run db:generate`. Commit the resulting migrations. Development migrations require a shadow database. Use `npm run db:studio` to inspect local data.

## Code layout

- src/app.ts assembles middleware and routes. src/server.ts starts the listener and handles shutdown.
- src/config validates environment settings. src/lib holds the database and logger.
- src/routes mounts versioned routes. src/middleware holds shared request handlers.
- src/modules groups code by domain. Keep routes, controllers, validation, services and repositories together within each feature as it grows.
- prisma contains the schema and SQL history. src/generated is regenerated during builds.
- tests contains API tests with injected database probes.

Run `npm run format` to format source and schema. Run `npm run check` for schema validation, client generation, build, type checks, lint, formatting and tests. Run `npm start` after `npm run build` to serve compiled code.
