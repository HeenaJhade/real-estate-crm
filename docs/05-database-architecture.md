# Proposed pilot ER diagram

This is a logical model. The current starter schema only defines Lead. Inspect the database and applied migrations before planning a transition. Preserve existing history. Do not infer workspace ownership for legacy rows.

```mermaid
erDiagram
  User ||--o{ Membership : joins
  Workspace ||--|{ Membership : contains
  Membership ||--o{ MembershipRole : holds
  Role ||--o{ MembershipRole : grants
  Workspace ||--o{ Contact : owns
  Contact ||--o{ ContactMethod : supplies
  Contact ||--o{ Lead : opens
  Membership ||--o{ Assignment : receives
  Lead ||--o{ Assignment : changes
  Lead ||--o{ Requirement : specifies
  Lead ||--o{ Activity : schedules
  Contact ||--o{ Ownership : holds
  Property ||--o{ Ownership : records
  Property ||--o{ Listing : offered
  Lead ||--o{ Visit : arranges
  Visit ||--|{ VisitListing : covers
  Listing ||--o{ VisitListing : shown
  Lead ||--o{ Deal : converts
  Deal ||--o{ DealListing : compares
  Listing ||--o{ DealListing : shortlisted
  Deal ||--o{ Brokerage : earns
  Brokerage ||--o{ Collection : settles
  Workspace ||--o{ Subscription : purchases
```

## Integrity and query paths

- Global identity is separate from workspace membership. Unique pair of user and workspace. One active primary owner per workspace. Business relationships reference membership IDs.
- Use organizationId plus parent ID on tenant foreign keys. Give each referenced pair a unique key. Scope human references by workspace. Normalize phone for lookup without globally enforcing uniqueness.
- Store exact decimal amounts and currency, UTC instants and the original local scheduling zone. Keep stage history and actor IDs. Index lead status and created time, assignee and due time, locality and availability with tenant first.
- Use a conditional unclaimed-to-claimed update. For reservations serialize on the inventory unit and check overlapping holds. Add uniqueness for provider, connection and event ID.
- Before applying a new migration, rehearse both clean creation and upgrade from a populated copy. Reconcile legacy rows in a reviewed mapping. Reject orphaned or ambiguous ownership.
