# MIMI Print Studio - Production readiness

Updated: 25 October 2026. Reviewed repository source and deployment documentation. This is a code and configuration review, not a live infrastructure or legal audit. Production dashboards, secret values, database configuration/backups, payment/email delivery, and actual fulfilment were not inspected.

## Release blockers before taking customer payments

- [x] **Make Stripe webhook processing safe to retry.** Raw request bytes are verified before processing; signed event IDs are persisted and deduplicated, pending Checkout completions remain pending, async payment outcomes are handled, payment/fulfillment transitions are monotonic, and confirmation emails use a persistent retry queue.
- [x] **Keep checkout usable after cancellation or payment failure.** Keep the basket until Stripe confirms payment, resume payment against the existing order, reuse open Checkout sessions, and ignore delayed failure/expiry events from superseded sessions.
- [x] **Resolve conflicting shipping prices.** Checkout and API charge 12.99 PLN below 150 PLN and free shipping from 150 PLN. The announcement says free shipping over 300 PLN. Align the announcement, checkout/API, shipping policy, and terms, including the exact threshold boundary.
- [x] **Ensure uploaded customer artwork reaches production.** Checkout sends customization data and the API stores it on order items, but confirm the product upload URL is included in that data, validate it server-side, and show it in the admin fulfilment view. Do an end-to-end order with a real uploaded design.
- [x] **Complete the fulfilment view.** Admin order management can change statuses, but does not expose the shipping address, customer notes, and item customization/design data needed to fulfil orders. Add these details and verify them against real orders.
- [x] **Handle checkout creation failures without orphaning orders.** Checkout now persists a request key before submission; the API uniquely maps it to one order and returns the order ID when session creation fails. Repeated requests recover that order, and Stripe session creation reuses attempt-specific idempotency keys.
- [x] **Make webhook email delivery recoverable.** Paid-order emails use the persistent retry queue and scheduled worker; Resend response errors now reschedule instead of being marked sent, successful provider IDs are stored, and stable provider idempotency keys prevent duplicate sends on retries. User/order values are escaped before insertion into email HTML.
- [ ] **Verify and configure the canonical public domain.** Frontend canonical and social URLs now use `VITE_SITE_URL` (falling back to the current host), and terms no longer name an unverified domain. `mimishop.pl` did not resolve in prior verification; a current DNS lookup from this environment returned a server failure, so the actual customer domain remains unconfirmed. Confirm domain/DNS and configure Pages, `VITE_SITE_URL`, API `WEB_ORIGIN`, Clerk allowed origins, Stripe return URLs, and public policy copy.

## Complete product and operational gaps

- [ ] **Make shop categories work.** Footer links include `?category=...`, but `Shop.tsx` does not read the query string or pass category to the API.
- [ ] **Add catalog pagination and empty-result feedback.** The API paginates, but the storefront currently needs a way to browse beyond its first response and clearly report no results.
- [ ] **Finish bulk quote handling.** Public requests are stored and rate-limited, but there is no owner notification or admin inbox/workflow. Add failure/loading feedback and prevent duplicate submissions in the form.
- [ ] **Align inventory and pricing with the offer.** Order creation uses `basePrice` and checks only `active`; it does not enforce stock or apply configured price tiers. Decide whether products are made to order or stock-limited and implement that consistently.
- [ ] **Refresh order confirmation status.** The confirmation screen fetches once. Add bounded polling/retry so asynchronous payment completion appears without manual reload.
- [ ] **Fix and verify account order history.** Confirm the UI uses API fields `orderStatus` and `unitPrice`, displays `new` and other statuses correctly, and offers navigation past the first ten orders.
- [ ] **Provide useful admin failure feedback.** Surface failed list loads and product/order mutations with retryable, actionable messages.
- [ ] **Finish storefront localization.** Product/catalog copy, admin screens, emails, and some metadata remain English or untranslated. Decide the supported PL/EN scope and align Clerk language if needed.
- [ ] **Complete search/favorites behavior.** Implement the visible controls or remove them until they work.
- [ ] **Add search indexing assets and a not-found page.** Add `robots.txt`, `sitemap.xml`, and a router catch-all with a useful 404 page; verify canonical URLs on public pages.
- [ ] **Decide whether to sync carts across devices.** The current cart is browser local storage; the MongoDB Cart model is unused. This is optional unless cross-device persistence is part of the offer.

## Production environment and business verification

- [ ] **Inspect host configuration without exposing secret values.** Verify Cloudflare Pages project/branch/build settings and production build variables (`VITE_API_URL`, production Clerk publishable key, `VITE_USE_MOCK=false`). Verify Fly app and secret names/status, `WEB_ORIGIN`, production Clerk keys from the same instance, MongoDB URI target, Stripe mode/webhook secret, Cloudinary account, and Resend sender/recipient. Never put secret values in this file.
- [ ] **Verify database safeguards.** Confirm the API points at the intended production database, Atlas/network access is restricted, backups are enabled and restorable, and a recovery owner/process exists.
- [ ] **Verify live auth and authorization.** Test production sign-in, signup/email verification and password recovery; confirm the intended production Clerk user has the MongoDB admin role; confirm a normal customer is denied admin routes. Ensure admin return-to-checkout behavior is correct.
- [ ] **Exercise real payment methods and refunds.** In the intended Stripe mode, verify cards, BLIK, and P24 as configured, cancellation, delayed/asynchronous completion, duplicate webhook delivery, refund handling, and customer/owner emails. Do not accept paid orders until the webhook blockers above are resolved.
- [ ] **Verify uploads and customer data lifecycle.** Confirm design uploads are private/appropriate for customer artwork, files are retained/deleted according to policy, and account deletion/retention behavior matches published privacy terms. Uploads currently accept images and PDF up to 10 MB and are stored in Cloudinary.
- [ ] **Review public legal and commercial content with the business.** Confirm operator identity/contact details, consumer returns and exceptions for personalized goods, privacy/data retention, cookies/auth providers, delivery/tracking promises, prices, taxes, and both language versions. Existing policy pages are present but have not been legally validated.
- [ ] **Confirm monitoring and support operations.** Set up API error/uptime alerts, log access/retention, payment and email failure review, customer support ownership, and an incident/rollback contact. Health endpoint alone only reports process/API health.

## Release checklist

- [ ] Resolve all payment/fulfilment blockers above before enabling customer orders.
- [ ] Review and commit intended changes/assets. Current workspace has a modified generated `apps/web/tsconfig.tsbuildinfo`; discard it if it is only a local build artifact, or confirm intentional before release.
- [ ] Run the frontend and API production builds after changes. Builds do not verify sign-in, real payment completion, emails, backup restoration, or fulfilment.
- [ ] Verify desktop/mobile views, PL/EN, direct refreshes of `/admin`, `/account`, and product URLs, checkout return/cancel behavior, non-admin rejection, and real catalog/order data.
- [ ] Deploy frontend and API changes to their respective hosts. Verify API health, frontend API/CORS connection, canonical URLs, static assets, and application route fallback.
- [ ] Record deployed commit/date and actual test results in `DEPLOYMENT.md`; use the current deployment record there as historical evidence, not proof of the present release.

## Confirmed foundations / review corrections

- [x] Stripe webhook route receives raw JSON bytes before the global JSON parser and validates the Stripe signature.
- [x] Checkout sends per-item customization and the order API persists it. End-to-end uploaded-artwork persistence and admin visibility still need verification/implementation.
- [x] Clerk auth, MongoDB-backed admin role checks, order creation, Stripe Checkout, Cloudinary upload validation, Resend email templates, and public privacy/cookie/terms/shipping pages exist in source.
- [ ] Production operation of these integrations is unverified; source presence is not production readiness.
