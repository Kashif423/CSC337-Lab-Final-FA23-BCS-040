# CSC337 Lab Final — Campus Resource Booking

Next.js App Router frontend for the supplied Variant 0 .NET midterm service.

## Local setup

1. Start the .NET API from the midterm folder with `dotnet run --urls http://localhost:5000`.
2. Copy `.env.example` to `.env.local`, set a random `NEXTAUTH_SECRET`, and set `API_BASE_URL` to the backend URL.
3. Run `npm install` and `npm run dev`.
4. Sign in with `student1 / pass1234` or `staff1 / pass1234`.

The compatibility adapter maps those exam credentials to the midterm API's seeded accounts. See `DECISIONS.md` for route and rendering details.

## Verification

Run `npm test`, `npm run build`, and `npx playwright test`. The E2E test needs a running backend. Send a correlated request with:

```sh
curl -H "x-correlation-id: exam-FA23-BCS-040" http://localhost:3000/api/health
```

## Deployment

Set `API_BASE_URL`, `NEXTAUTH_URL`, and `NEXTAUTH_SECRET` in Vercel project settings. The backend must be hosted at a public HTTPS URL. Submit the GitHub and Vercel URLs and screenshots alongside this repository.

The submitted frontend is live at https://csc337-lab-final-fa23-bcs-040.vercel.app/ and its API is live at https://csc337-lab-final-api-fa23-bcs-040.vercel.app/. Production environment variables are configured on Vercel. `evidence/public-booking.png` shows a booking made on the public frontend.

The `backend/` folder contains the supplied .NET 8 midterm API adapted for container hosting. Its Dockerfile listens on `PORT`. For a classroom demo, its SQLite database is placed in `/tmp`; this is ephemeral on serverless platforms and should be replaced with durable database storage if bookings must survive instance restarts.

