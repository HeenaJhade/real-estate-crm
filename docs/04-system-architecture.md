# System architecture

The browser calls Express under /api/v1. Resolve identity, active membership, entitlement and action scope before a domain service performs a tenant-scoped operation through Prisma. Use response mappers to exclude sensitive fields.

Keep the API a modular monolith. Identity, tenancy, contacts, inventory, sales and reporting own their respective writes. A transaction records business changes, audit metadata and any necessary outbox event. A worker retries safe operations using a stable event identifier. Avoid holding a transaction open during provider calls.

React features own their queries, forms and screens. Use URL filters, scoped TanStack Query keys and local component state. Introduce shared packages after actual reuse. Add Redis and BullMQ when scheduling or integration volumes justify them. Store private media outside the application server.
