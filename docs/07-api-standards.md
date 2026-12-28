# API conventions

Only GET /api/v1/health and /api/v1/health/ready exist. Readiness returns 503 without a database.

Proposed workspace prefix is /api/v1/workspaces/{workspaceId}. Use GET and POST /leads, GET and PATCH /leads/{id}, POST /leads/{id}/assignments and POST /leads/{id}/conversions. Use DELETE for soft deletion. Treat workspaceId as input and resolve access server-side.

- Lists return data and page metadata. Use bounded page sizes and stable order including ID as final tie breaker.
- Respond with 201 for create, 202 for accepted async tasks, 409 for version conflicts, 422 for field validation and 429 for throttling.
- Return a stable error code, user-safe message, field issues and request ID. Exclude internal traces.
- Use ISO dates, decimal strings and explicit currencies. Version writes and retry-sensitive operations. OpenAPI is the proposed contract source.
