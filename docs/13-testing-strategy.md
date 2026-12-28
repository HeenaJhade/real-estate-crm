# Verification plan

Run npm run check from the root. Current backend probes cover liveness, injected readiness success and failure, unknown routes and malformed JSON. This does not exercise a live MySQL server.

Pilot release gates include independent workspace fixtures, revocation, scoped search and exports, simultaneous claims, competing bookings, payment retries, exact decimal calculations, import rollback and recovery drills.

Browser journey covers signup, onboarding, import, lead assignment, visit and conversion. For the current demo test search via Ctrl+K, clear empty search, navigate pages, edit a stage from the board, add a sample lead, reload the same tab, filter by owner and inspect mobile and dark layouts.
