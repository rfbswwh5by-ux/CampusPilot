# CampusPilot starter

A Next.js + Supabase + Stripe foundation for a nationwide student productivity SaaS.

## Requirements
- Node.js 20.9+
- A Supabase project
- A Stripe account
- A Vercel account (for deployment)

## Run locally
1. Install Node.js.
2. Copy `.env.example` to `.env.local` and fill in the Supabase values.
3. In Supabase SQL Editor, run `supabase/schema.sql`.
4. Run `npm install`.
5. Run `npm run dev` and open http://localhost:3000.

Authentication uses Supabase email/password. Set the local and deployed Site URL / redirect URLs in Supabase Authentication settings.

## Stripe setup
Create monthly and annual recurring prices in Stripe. Put their Price IDs in the environment variables. Configure a webhook to:
`https://YOUR-DOMAIN/api/stripe/webhook`
Subscribe to `checkout.session.completed`, `customer.subscription.updated`, and `customer.subscription.deleted`.
Set `STRIPE_WEBHOOK_SECRET` from the webhook endpoint signing secret.

Before accepting real payments, test checkout, renewal, cancellation, failed payment, and access revocation in Stripe test mode. The checkout endpoint is intentionally gated until Stripe environment variables are configured.

## Deploy
Push this folder to a private GitHub repository, import it into Vercel, and add the same environment variables in Vercel Project Settings. Deploy only after testing authentication and database policies.

## Important launch checklist
- Add a privacy policy, terms, contact/support route, and clear cancellation instructions.
- Configure Supabase email templates and production redirect URLs.
- Enable MFA for administrator accounts.
- Review Supabase Auth, database RLS, Stripe webhook logs, backups, and retention settings.
- Do not collect bank credentials or sensitive financial account data in this MVP. StudentWallet starts as a manual budget tracker.
- This is a development starter, not a finished or audited production system.
