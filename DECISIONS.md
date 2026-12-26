# Rendering decisions

| Page | Strategy | Reason |
|---|---|---|
| / | SSG | Static introduction and navigation need no user data. |
| /resources | ISR, 60 seconds | The public catalogue is prerendered and refreshed every 60 seconds. A client component filters and paginates the list. |
| /resources/[id] | SSR, force-dynamic | Availability changes after each loan and a missing ID must return a custom 404. |
| /dashboard | SSR shell plus Client Component | Server checks the session; TanStack Query loads and mutates each student's loans on the client. |
| /staff | SSR, force-dynamic | Staff data and role authorization must be checked on every request. |
| /login | Client Component | Credentials and form errors are interactive. |

## Midterm API compatibility

The supplied Variant 0 midterm API exposes /api/equipment and /api/loans, authenticates by email, and has seeded demo accounts. The frontend adapter in src/lib/api.ts maps the final exam concepts and demo names to those actual routes. Set API_BASE_URL to the deployed backend URL. The backend must be publicly hosted and reachable by Vercel; localhost works only for local development.

