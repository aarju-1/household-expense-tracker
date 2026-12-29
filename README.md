# HomeLedger

Production-ready shared expense tracker for two people. Built with Next.js App Router, TypeScript, Tailwind, Supabase Auth/PostgreSQL/RLS, Recharts, and Vercel.

## Local setup
1. Install Node 20+ and npm.
2. `npm install`
3. Create a Supabase project.
4. In SQL Editor, run `supabase/migrations/001_initial.sql`.
5. In Supabase Auth > URL Configuration, add `http://localhost:3000/auth/callback` to Redirect URLs.
6. Copy `.env.example` to `.env.local` and fill URL, anon key, service-role key, cron secret.
7. `npm run dev`, open localhost:3000.

## Supabase configuration
- Enable Email/Password auth.
- Run the migration. It creates public users, households, members, expenses, splits, settlements, recurring expenses, triggers, RLS policies, and transactional PostgreSQL RPC functions.
- The service-role key is server-only and never exposed to browser code.
- Set Site URL to your production domain and callback URLs to `https://domain/auth/callback`.
- Password reset uses Supabase Auth.

## Usage
Create account, confirm email, then Settings > Create household. Partner signs up, Settings > Join household with invite code. Both users can add/view/delete expenses and settlements. The invite code is displayed in Settings.

## Recurring expenses
POST `/api/recurring` with household_id,name,amount_cents,category,paid_by,split_method,next_date. Configure Vercel Cron to GET `/api/cron/recurring` every day with Authorization `Bearer <CRON_SECRET>`. The cron route creates due expenses and advances next_date.

## Deployment
1. Push code to GitHub and import into Vercel.
2. Set environment variables from `.env.example`.
3. Set `NEXT_PUBLIC_APP_URL` to production URL.
4. Deploy. Add production callback URL in Supabase.
5. For cron, add `vercel.json` cron schedule or configure Vercel Cron.

## Tests
`npm test` covers cent-safe splitting, custom percentage validation, individual expenses, balance settlement calculations, and authorization guard behavior.
`npm run typecheck && npm run build`.

## Security
All API mutations require Supabase Auth. Household membership is checked server-side and RLS enforces household isolation. RLS helper functions use SECURITY DEFINER. Service-role key is only used in cron route. Financial amounts are integer cents. Expense creation is one PostgreSQL transaction through `create_expense`.
