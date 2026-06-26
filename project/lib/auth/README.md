# Authentication Architecture

This slice implements email/password authentication with role-aware sessions.

- `session.ts` signs and verifies HTTP-only cookie sessions with `jose`.
- `validation.ts` centralizes email and registration validation.
- `password.ts` centralizes password-strength rules used by the UI and API.
- `guards.ts` provides server-side route guards for protected pages.

Required environment variables:

- `MONGODB_URI`
- `AUTH_SECRET`

`AUTH_SECRET` must be a long random value in production. Admin users are not created through registration; create them manually in MongoDB by setting `role` to `admin`.
