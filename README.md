# Nazeef – Frontend

Next.js (App Router) web app for the Nazeef laundry service platform: customers, laundry admins, couriers and super admin dashboards (Arabic/English with RTL).

## Running locally

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values (this file is git-ignored — never commit it):
   - `NDEEF_BACKEND_URL` – the backend origin. For a local backend use `http://localhost:5021`
     (in development this is also the default; in production you **must** set it).
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID` – Google OAuth client ID. Add `http://localhost:3000` and
     `http://127.0.0.1:3000` as Authorized JavaScript origins in Google Cloud Console.
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` – optional.
   - `NEXT_PUBLIC_ENABLE_DIDIT_VERIFICATION` – `true` to use real Didit KYC in development.
3. `npm run dev`

The browser talks to the backend through the Next.js proxy at `/api/backend/*` (avoids CORS). The proxy forwards the
client IP (`X-Forwarded-For`) so the backend rate limiter works per user.

## Build

`npm run build` now fails on TypeScript errors (ESLint runs separately via `npm run lint`). To temporarily bypass: `NEXT_IGNORE_BUILD_ERRORS=true npm run build`.

## Password policy

Matches the backend (ASP.NET Identity): at least 8 characters with an uppercase letter, a lowercase letter, a digit and a
symbol. The shared rule lives in `src/app/lib/password-policy.ts`.

## Notes

- Auth token is stored in `localStorage` (`nadeef_user`). Route protection in the UI is a convenience only; the backend is
  the authority for authorization.
- Identity verification (Didit): manual completion is disabled on the backend unless `Verification:AllowManualCompletion=true`
  (local development only) and `NEXT_PUBLIC_ENABLE_DIDIT_VERIFICATION` is not `true`.
- The bundled UI primitives come from [shadcn/ui](https://ui.shadcn.com/) (MIT).
