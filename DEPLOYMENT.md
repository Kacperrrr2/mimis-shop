# MIMI Print Studio — Deployment and services

Last reviewed: 12 September 2026.

This guide describes the repository configuration and a repeatable deployment procedure.
The owner confirms the live site and live admin login work. Hosting dashboards and deployed
secrets have not been inspected. The frontend is hosted on Cloudflare Pages at https://mimis-shop.pages.dev. The updated frontend was verified after pushing to GitHub main; dashboard build/branch settings have not been inspected.

## Services and responsibilities

| Service / component | What it does | Configuration / evidence |
| --- | --- | --- |
| React + Vite frontend | Storefront, cart, account, and admin screens | `apps/web`; static build output `apps/web/dist` |
| Fly.io API hosting | Runs the Node.js/Express backend | Root `fly.toml`: app `mimi-shop-api`, Amsterdam (`ams`), port 4000 |
| MongoDB + Mongoose | Products, users/admin roles, orders, and bulk quotes | API `MONGODB_URI`; production provider/cluster not verified |
| Clerk | Sign-up, sign-in, sessions, and password recovery | Frontend publishable key; API publishable and secret keys |
| Stripe | Hosted checkout and payment notifications | `apps/api/src/services/payments.ts`; card, BLIK, and P24 configured in code |
| Cloudinary | Product/site images and uploaded customer designs | API Cloudinary credentials; site images use Cloudinary URLs |
| Resend | Customer order confirmations and owner order notifications | `apps/api/src/services/email.ts` |
| Domain / DNS provider | Points the shop domain to the frontend host | Customer-facing domain and provider unconfirmed; set frontend `VITE_SITE_URL` after confirming the domain |
| Google Fonts | Loads the Parisienne font | `apps/web/index.html` |

Clerk handles identity. Admin authorization is a MongoDB user record with `role: "admin"`,
matched by Clerk user ID. Renaming the storefront does not rename Fly apps, domains, or database identifiers.

## Deployment record to complete

| Setting | Current record |
| --- | --- |
| Frontend host and project | Cloudflare Pages: `mimis-shop`, https://mimis-shop.pages.dev |
| Frontend deployment method / Git branch | GitHub `main` push was followed by the new live build; verify integration settings in Cloudflare |
| Shop canonical URL in source | Uses build-time `VITE_SITE_URL`; falls back to the current browser origin. Exact public domain remains unconfirmed. |
| API Fly app | `mimi-shop-api` in repository configuration |
| API base URL implied by app name | `https://mimi-shop-api.fly.dev/api/v1` — verify against deployed frontend settings |
| Database provider / cluster / database name | Record non-secret identifiers after dashboard verification |
| DNS provider | Awaiting confirmation |
| Last deployed commit and date | Release `c5b23b8`, verified 12 September 2026: Fly API deployed and healthy; Pages serves updated branding, favicon, and admin fix |

## Which part needs deployment?

- Website copy, colors, favicon, translations, navigation, and admin UI: rebuild and deploy the frontend.
- API routes, payment handling, email templates, and database logic: deploy the API.
- Changes to both: deploy both, keeping API compatibility during rollout.
- Documentation-only changes: commit them; no runtime deployment needed.

The current rebrand includes both frontend changes and an API order-email signature change.
Read [TODO.md](TODO.md) before calling the purchase flow ready: checkout/payment integration issues remain.

## Environment variables

### Frontend: set in the hosting build environment

| Variable | Production value / purpose |
| --- | --- |
| `VITE_API_URL` | Deployed API URL including `/api/v1`, without a trailing slash |
| `VITE_SITE_URL` | Confirmed public storefront origin (for example, `https://shop.example`); set before production builds |
| `VITE_CLERK_PUBLISHABLE_KEY` | `pk_live_...` from the production Clerk instance |
| `VITE_USE_MOCK` | `false` to use the real API |

Vite embeds these values during the build. Rebuild after changing them. Every `VITE_` value is
browser-visible; only the Clerk **publishable** key belongs here, never service secret keys.
See [Vite environment variables](https://vite.dev/guide/env-and-mode.html).

### API: set as Fly environment variables/secrets

The required configuration is defined in `apps/api/src/config/env.ts`.

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | Connection to the intended production database |
| `WEB_ORIGIN` | Exact confirmed frontend origin; used for CORS and checkout return URLs |
| `CLERK_PUBLISHABLE_KEY` | Same production instance/key as the frontend |
| `CLERK_SECRET_KEY` | Matching production `sk_live_...` secret |
| `STRIPE_SECRET_KEY` | Stripe secret for the intended environment |
| `STRIPE_WEBHOOK_SECRET` | Signing secret for the deployed webhook endpoint |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account/cloud identifier |
| `CLOUDINARY_API_KEY` | Cloudinary API credential |
| `CLOUDINARY_API_SECRET` | Cloudinary secret |
| `RESEND_API_KEY` | Resend API credential |
| `RESEND_FROM` | Approved sender address for actual customer delivery |
| `SHOP_OWNER_EMAIL` | Recipient of order notifications |
| `PORT` | `4000`, already configured in root `fly.toml` |
| `NODE_ENV` | `production`, already configured in root `fly.toml` |
| `COOKIE_DOMAIN` | Optional; do not add a value without a specific need |

The checked-in `.env.example` files are incomplete; use the tables above and the API schema.
Do not copy the local `.env` wholesale into production. Local development should use matching
Clerk development keys (`pk_test_...` / `sk_test_...`) and an explicitly chosen development database.
Local and production Clerk user IDs/admin records can differ.

## Prepare a release

Run from the monorepo root in PowerShell. Node 22 matches the API Docker image.

```powershell
Set-Location D:\repo\mimi-shop
git status --short
npm.cmd ci
npm.cmd run build
```

Review the intended changes and commit them using the normal repository workflow. Include new
source/public assets. Record the commit with `git rev-parse HEAD`. The build checks compilation;
it does not verify authentication, database contents, payments, or email delivery.

## Deploy the API to Fly.io

Use the **root** `fly.toml` from the **repository root**. It selects `apps/api/Dockerfile`, whose
build needs the monorepo files. A second `apps/api/fly.toml` exists; do not switch between the two
without checking the build context. The current Docker Compose API context is not this production procedure.

With the Fly CLI installed and access to the existing app:

```powershell
fly auth login
fly status --app mimi-shop-api
fly secrets list --app mimi-shop-api
fly deploy --config fly.toml --app mimi-shop-api
```

Check or update production secrets only when needed. `fly secrets list` shows names/status,
not secret values. For importing credentials, prepare a protected file **outside the repository**
containing only the intended API `NAME=value` entries, then use:

```powershell
Get-Content -LiteralPath 'C:\secure\mimi-production.env' | fly secrets import --app mimi-shop-api
```

Replace that example path with your protected file. This changes the live app's secrets and can
restart/update machines; it is not a routine prerequisite for every deploy. Do not print credentials
or put their literal values in documentation or shared command history.
See [Fly deployment](https://fly.io/docs/flyctl/deploy/) and [secret import](https://fly.io/docs/flyctl/secrets-import/).

The root configuration permits stopping all machines when idle (`min_machines_running = 0`),
so a request after inactivity may include startup time. The configured VM has 256 MB RAM.

## Deploy the frontend

The live frontend is https://mimis-shop.pages.dev on Cloudflare Pages. Open the existing `mimis-shop` Pages project in Cloudflare to inspect deployments and build settings. A push to GitHub `main` was followed by the updated live build. Use these repository-root build settings:

| Build setting | Value |
| --- | --- |
| Working directory | Repository root |
| Install command | `npm ci` |
| Build command | `npm run build -w apps/web` |
| Publish/output directory | `apps/web/dist` |
| Build-time variables | The four frontend variables above |

For a Git-connected host, push the reviewed commit to its configured deployment branch and inspect
the resulting build. For a manual host, build with the production frontend variables and publish
the **contents of `apps/web/dist`**, including `favicon.svg` and the `assets` directory.

Configure the host to serve `index.html` for app routes such as `/admin`, `/account`, and
`/product/example` while serving actual assets normally. React Router needs this fallback on refresh.
The existing `apps/web/Dockerfile` runs the development server; it is not the static production setup.
Do not use `vite preview` as the production server. See [Vite deployment guidance](https://vite.dev/guide/static-deploy.html).

## Service setup and post-deployment verification

1. API health:

   ```powershell
   Invoke-RestMethod 'https://mimi-shop-api.fly.dev/api/v1/health'
   fly status --app mimi-shop-api
   fly logs --app mimi-shop-api
   ```

   The health route returns `{ ok: true, service: "mimi-api" }`; it is not a comprehensive service test.
   Stop log streaming with Ctrl+C.
2. Confirm the frontend calls the intended API and has no CORS errors. Check direct route refreshes,
   mobile layout, branding, favicon, PL/EN selection, and navigation.
3. In Clerk, verify production domain/sign-in settings. Test customer sign-in, password recovery,
   admin return navigation, and rejection of a non-admin account.
4. In Stripe, verify the endpoint `https://mimi-shop-api.fly.dev/api/v1/payments/webhook` and its
   corresponding signing secret. Resolve the payment items in TODO before treating checkout as ready.
5. Verify uploads reach the intended Cloudinary account and order notifications reach both the
   customer and owner through Resend. Successful upload alone does not prove the design is saved on the order.
6. Record the release commit, date, environment, and test results in the deployment record above.

## Granting admin access

Find the person's Clerk user ID in the intended environment, then run from a trusted checkout
whose API environment points to the intended database:

```powershell
npm.cmd run promote-admin -w apps/api -- user_REPLACE_WITH_CLERK_ID
```

This creates or updates a MongoDB record with `role: "admin"`. It does not create the Clerk account.
Do not run it against a database chosen by accident. No seed step is needed for deployment:
`apps/api/src/seed.ts` deletes existing products before inserting sample data.

## If a release needs to be rolled back

Use the Cloudflare Pages project's previous successful production deployment to roll back the frontend.
For the API, redeploy a known-good commit from a separate clean checkout using its root Fly config;
keep the current working directory intact. A code rollback does not undo database or secret changes.
Recheck health, sign-in, and the affected workflow afterward.

## Verification of release c5b23b8

- Frontend and API production builds passed.
- API Fly deployment completed; its health endpoint returned HTTP 200 with ok=true.
- https://mimis-shop.pages.dev returned HTTP 200 and the MIMI Print Studio title.
- The live JavaScript contains the language preference and admin access-error changes and targets the Fly API.
- /favicon.svg returned SVG; /admin and /account returned the app HTML successfully.
- Authenticated login and payment/email flows were not exercised.
- `mimishop.pl` did not resolve during the September 2026 verification. A DNS lookup from the current development environment on 30 October 2026 returned a server failure, and HTTPS name resolution failed; this does not establish domain ownership or registry status. The intended customer-facing domain still needs confirmation. Frontend canonical and social URLs now use `VITE_SITE_URL` (falling back to the current host); set it and align API `WEB_ORIGIN`, Clerk allowed origins, Stripe return URLs, and public policy copy once the domain is confirmed.
