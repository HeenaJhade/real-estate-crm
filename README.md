# Realestate CRM

Phase 00. Open the lead workspace to review the pilot interaction design. Haven and Meridian Realty are sample names. All records are synthetic. Never enter real customer information in this preview.

## Run locally

Use Node 24 and npm 11. From the repository root, run `npm ci` on a fresh clone with workspace links enabled. If Windows restricts directory links, use both commands below instead.

```powershell
npm ci --prefix frontend --workspaces=false
npm ci --prefix backend --workspaces=false
```

- `npm run dev` starts the frontend on the Vite URL printed in the terminal.
- `npm run dev:api` in a second terminal starts the optional API. Generate the client with `npm run db:generate -w backend` before the first run.
- `npm run check` validates both applications. Database access is unnecessary for the current smoke tests.
- The API has health probes only. The starter migration is unsuitable for real tenants. See [database plan](docs/05-database-architecture.md) before changing it.

## Try the prototype

Filter by Qualified, search by locality, switch to the board and open a person. Change the follow-up date to today, save and open Due today. Reload to check the edit. Closing the tab clears the demo session. The theme preference survives reloads.

## Planning index

[Vision](docs/01-product-vision.md) · [Requirements](docs/02-product-requirements.md) · [Workflows](docs/03-business-workflows.md) · [System](docs/04-system-architecture.md) · [ER diagram](docs/05-database-architecture.md) · [Access](docs/06-roles-and-permissions.md) · [API](docs/07-api-standards.md) · [UX](docs/08-design-system.md) · [AI](docs/09-ai-architecture.md) · [Security](docs/10-security.md) · [Integrations](docs/11-integrations.md) · [Billing](docs/12-subscription-and-billing.md) · [Testing](docs/13-testing-strategy.md) · [Deployment](docs/14-deployment.md) · [Roadmap](docs/15-development-roadmap.md) · [Decisions](docs/16-architecture-decisions.md) · [Progress](docs/17-development-progress.md) · [Changes](docs/18-change-log.md)

