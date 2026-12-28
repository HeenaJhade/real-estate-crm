# Deployment plan

Local development uses npm workspaces and optional MySQL. Staging uses synthetic fixtures with independent storage and credentials. Production needs separate secrets, backups and alerting. No infrastructure provisioned yet.

Pipeline order is install, static checks, tests, production build, staging migration rehearsal, smoke tests, approval and monitored rollout. Use additive migrations and compatible rollback releases. Confirm recovery before destructive changes.

Evaluate static hosting, a containerized Express service, managed MySQL and private storage near the target market. Add workers and Redis on demonstrated load. Monitor readiness, latency, failed jobs, backup age and AI cost. Proposed pilot recovery targets are one hour of data loss and four to eight hours for service recovery, subject to drills.

## Hosted demo

Vercel project root is frontend. Publish the built assets only for temporary reviews. Render uses the root render.yaml for an explicitly deployed free web service in Singapore. Keep the source repository private. The server listens on the platform PORT. Use /api/v1/health for process health. Readiness returns 503 until MySQL is configured. Do not apply the starter migration to a real database.

Set CLIENT_ORIGIN on Render to the final HTTPS frontend origin before enabling browser requests. The demo does not call the API. Never place credentials in Vite variables, the blueprint or the repository.
