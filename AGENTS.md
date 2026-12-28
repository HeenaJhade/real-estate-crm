# Engineering agreements
Read README.md and docs/17-development-progress.md first. Keep discovery choices separate from shipped functionality. Update progress and decisions alongside changes.

- Work from root with Node 24 and npm workspaces. Run npm run check before handoff. Never migrate a customer database during setup.
- Keep feature code local. Centralize tenant validation and enforce action, record and field access in backend services. Include two independent workspaces in integration fixtures.
- Keep synthetic demo data separate from authenticated traffic. No secrets, real customer data or access tokens in source, previews or logs.
- Use Inter, semantic theme variables and native scroll in the CRM. Verify narrow screens, keyboard focus, reduced motion, empty results and both themes. Every visible action needs a result.
- Preserve migration history. Add a new migration for reviewed changes and test against an isolated MySQL database.
- Do not publish, send messages or incur provider charges during local development.
