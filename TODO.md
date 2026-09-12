# MIMI Print Studio — Remaining work

Updated: 12 September 2026. Reviewed against current local source code.
The live site exists and the owner reports live admin login works. Production dashboards,
secrets, database contents, payment flows, and email delivery were not checked in this review.
Completed locally does not mean deployed. This is a prioritized backlog, not a full audit.

## 1. Fix before accepting customer orders through this version

- [ ] **Fix Stripe webhook body parsing.** `apps/api/src/app.ts` runs `express.json()` before the payment router, so its `express.raw()` cannot recover the original bytes. Mount the webhook before JSON parsing. Test valid and invalid signed events.
- [ ] **Handle payment retries and delayed results.** `routes/payments.ts` marks every `checkout.session.completed` event paid without checking payment status. Repeated events resend emails and reset fulfillment to processing. Handle pending/success/failure, deduplicate events, and prevent completed fulfillment from moving backward. Add focused regression tests.
- [ ] **Carry uploaded designs into orders.** `Product.tsx` keeps `designUrl` in component state; `CartContext.tsx` has no customization field and `Checkout.tsx` sends only product ID and quantity. Persist design references through cart and order creation, and display them in admin. Keep different designs for the same product as separate lines; adjust the API's duplicate-product check accordingly.
- [ ] **Keep checkout recoverable after cancellation.** Checkout clears the cart before payment, but the cancellation page links to the now-empty checkout. Preserve/restore items or support payment retry on the pending order. Avoid duplicate orders on retry.
- [ ] **Choose one shipping rule.** The banner says free shipping over **300 PLN**; checkout/API use **150 PLN or more** and **12.99 PLN** below that. Align the banner, checkout, API, shipping page, and terms, including the exact threshold boundary.
- [ ] **Align guest-checkout messaging with behavior.** The UI says guests can continue, but checkout and the API require sign-in. Implement guest checkout or make sign-in requirements clear. Preserve the checkout destination through login; the current return flow only allows admin routes.
- [ ] **Fix account order history.** `Account.tsx` reads `status` and item `price`; the real API returns `orderStatus` and `unitPrice`. Fix types/rendering, handle the `new` status, verify real totals/statuses, and add navigation beyond the first ten orders.
- [ ] **Expose fulfillment details in admin.** Add shipping address, customer notes, and uploaded designs to order details. The current table handles order/status management but does not provide the full fulfillment workflow.

## 2. Other confirmed product gaps

- [ ] **Make category links filter the shop.** Footer links use `/shop?category=...`, but `Shop.tsx` ignores query parameters. Pass filters to the API and include them in query keys. Homepage category cards are currently non-clickable; no broken `/magnets/...` links remain there.
- [ ] **Add catalog pagination and empty-result feedback.** Support browsing beyond the API's first page.
- [ ] **Finish bulk quotes.** Requests are saved, but there is no owner notification or admin quote inbox. Add loading/error feedback and prevent duplicate submissions in `Business.tsx`. Capture the form before awaiting instead of reading `e.currentTarget` afterward.
- [ ] **Align inventory and quantity pricing with the offer.** The order API uses `basePrice` and checks `active`, but does not apply stored price tiers or enforce stock. Decide whether items are made to order or stock-limited, then implement the appropriate rules consistently.
- [ ] **Refresh pending payment status.** `OrderConfirmation.tsx` fetches once. Wait for auth readiness and add bounded refresh/retry so a later webhook update appears without a manual reload.
- [ ] **Finish localization.** Product-card labels, admin screens, emails, and some metadata remain English. Catalog names/descriptions are not translated by the language switch. Decide which should follow PL/EN; configure Clerk localization if desired.
- [ ] **Resolve decorative search/favorites icons.** Implement their actions or remove them until available.
- [ ] **Add `robots.txt`, `sitemap.xml`, and a not-found route.** Public assets currently include the favicon; the router has no catch-all page.
- [ ] **Show admin request failures.** Add actionable feedback for failed list loads and product/order mutations.
- [ ] **Optional: synchronize carts across devices.** Current carts persist in browser localStorage; the MongoDB Cart model is unused.

## 3. Environment and live verification — not confirmed defects

- [ ] **Resolve/recheck local Clerk configuration.** Earlier inspection found development publishable keys with a production backend secret. Use keys from the same development instance and restart the API. The development user ID may need its own MongoDB admin role. Keep working production settings separate.
- [ ] **Verify deployed environment settings.** Check frontend API URL, `VITE_USE_MOCK=false`, matching production Clerk keys, API `WEB_ORIGIN`, MongoDB target, and service credentials in the hosting dashboards. Missing secrets in `fly.toml` do not mean hosted secrets are missing.
- [ ] **Verify payments end to end.** Confirm intended Stripe mode, webhook URL/signing secret, and payment methods. Exercise card/BLIK/P24, cancellation, delayed payment, and repeated webhook delivery after the code fixes above.
- [ ] **Verify email delivery.** Check deployed `RESEND_FROM`, sending-domain verification, owner recipient, and customer/owner messages. Add retry handling where failures would otherwise be lost. Current service configuration is unknown.
- [ ] **Test Clerk password recovery and verification.** Standard sign-in/sign-up components already exist. Test recovery with a password account; a custom reset-password screen is not a confirmed missing feature.
- [ ] **Review live catalog and business content.** Confirm product images/prices/options, contact email, business details, delivery promises, and PL/EN policy copy. About/contact/legal pages already contain content. Shipping copy promises tracking emails; implement tracking or adjust that promise.
- [ ] **Verify operations.** Confirm database backups/access rules and API error/health monitoring in the actual services. Current Atlas allowlists and backups have not been verified.

## 4. Release checklist

- [ ] Review and commit intended changes, including new language files and `apps/web/public/favicon.svg`. Review the untracked tote-bag asset separately; `tsconfig.tsbuildinfo` is generated build data.
- [ ] Run frontend and API builds after final changes. The earlier frontend build passed; the latest scrolling change passed TypeScript only. No end-to-end purchase test was performed by the agent.
- [ ] Check mobile/desktop layout, PL/EN switching, favicon, smooth navigation, admin return after sign-in, non-admin rejection, and real catalog/order display.
- [ ] Deploy frontend changes and the API email-branding change through the existing hosting setup. Verify direct loads of `/admin`, `/account`, and product URLs.
- [ ] Record the deployed revision and verification results here. Exercise the complete purchase flow after the checkout/payment fixes before treating it as ready for customer orders.

## Completed in local code

- [x] Rename branding to **MIMI Print Studio**, including translated business copy, metadata, admin heading, and order-email signature.
- [x] Add an SVG browser-tab favicon.
- [x] Add PL/EN storefront switching with a saved preference.
- [x] Preserve admin destination through sign-in; show access-check errors separately from denied permissions, with retry.
- [x] Improve smooth navigation/section scrolling, repeated section clicks, sticky-header spacing, and reduced-motion support.
- [x] Restore the original cream/blush/taupe palette after reverting the darker version.
- [x] Remove broken homepage category links by making the cards non-clickable.

Existing foundations: Clerk authentication, MongoDB admin roles/promotion script, admin product/order
screens, Stripe checkout creation, design uploads, order emails, and customer order endpoints exist.
Their remaining integration gaps and verification tasks are listed above.
