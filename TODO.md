# MIMI Made for You — Production Checklist

Everything that needs to be done before this is a fully working, live website.
Items are grouped by area and roughly ordered by priority.

---

## 1. Connect the frontend to the real API

The frontend currently uses mock data (`VITE_USE_MOCK=true`). Before going live,
every page must call the real Express API instead.

- [ ] **Shop page** — already switches between mock/real via `USE_MOCK` flag. Verify it works with the real API running.
- [ ] **Product detail page** — same as above, already wired. Test with real seeded products.
- [ ] **Checkout page** — currently a static shell with no real submission. Wire it up to create an order on the backend.
- [ ] **Cart** — guest cart works locally. Decide whether to persist it server-side for logged-in users (there is a `Cart` model already).
- [ ] **Account page** — login/register/logout/orders are wired. Test end-to-end with the real API.
- [ ] **Business (bulk quote) page** — already switches mock/real. Test the real `POST /api/v1/bulk-quotes` endpoint.
- [ ] **Set `VITE_USE_MOCK=false`** in the production environment variables.

---

## 2. Payments

The payment layer is a placeholder — nothing is charged yet.

- [ ] Choose a payment provider that supports **BLIK, Visa/Mastercard and Apple Pay** in Poland. Good options: **Przelewy24**, **Stripe**, **PayU**, **Tpay**.
- [ ] Implement `createPayment()` in `apps/api/src/services/payments.ts` using the provider's SDK.
- [ ] Implement `verifyWebhook()` with proper **signature validation** — never trust an unverified webhook.
- [ ] On a successful webhook, update `Order.paymentStatus` to `"paid"` and `Order.orderStatus` to `"processing"`.
- [ ] Wire the Checkout page to call `POST /api/v1/payments/create` and redirect the user to the provider's payment page.
- [ ] Add a post-payment return URL page (order confirmation / thank-you page).
- [ ] Test the full flow end-to-end in the provider's sandbox before going live.
- [ ] **Never store raw card numbers or CVV** in MongoDB.

---

## 3. File / image uploads (design uploads)

The product page has an upload placeholder but no actual upload logic.

- [ ] Choose a file storage provider: **Cloudflare R2** (cheapest), **AWS S3**, or **Cloudinary** (has image transforms).
- [ ] Add a file upload endpoint on the API (validate file type and size; reject non-images).
- [ ] Wire the frontend upload field on the Product detail page to call the upload endpoint.
- [ ] Store the returned file URL in the order's customization data.
- [ ] Consider virus/malware scanning for uploaded files before production.

---

## 4. Order creation flow

There is an Order model but no endpoint that creates orders from a cart.

- [ ] Add `POST /api/v1/orders` endpoint that:
  - Accepts cart items, shipping address, and customer details.
  - Validates stock / product existence.
  - Generates a unique `orderNumber`.
  - Creates the order with `paymentStatus: "pending"`.
  - Returns the order ID to pass to the payment provider.
- [ ] Add `GET /api/v1/orders/:id` for order status polling / confirmation page.
- [ ] Emit a confirmation email after payment is verified (see section 6).

---

## 5. Admin panel

There is a `role: "admin"` field on users but no admin UI.

- [ ] Protect admin routes with a middleware that checks `req.auth.role === "admin"`.
- [ ] Add `GET/PATCH/DELETE /api/v1/admin/products` for product management.
- [ ] Add `GET/PATCH /api/v1/admin/orders` to view and update order statuses.
- [ ] Add `GET /api/v1/admin/bulk-quotes` to view quote submissions.
- [ ] Build a minimal admin UI (a separate `/admin` route or a simple table-based page is enough to start).
- [ ] Seed at least one admin user or add a CLI script to promote a user to admin.

---

## 6. Email notifications

No emails are sent at all right now.

- [ ] Choose a transactional email provider: **Resend**, **Postmark**, or **SendGrid**.
- [ ] Send a **confirmation email** to the customer after a successful payment.
- [ ] Send an **internal notification** to the shop owner when a new order or bulk quote arrives.
- [ ] Add a **password reset** flow (forgot password → email link → reset form).
- [ ] Add **email verification** on registration.

---

## 7. Auth — missing pieces

JWT auth works, but several standard features are missing.

- [ ] **Password reset** — forgot password form + time-limited reset token + reset endpoint.
- [ ] **Email verification** — mark accounts as unverified until the user clicks a link.
- [ ] **Account lockout** — limit failed login attempts to prevent brute-force attacks.
- [ ] **OAuth (Google / Facebook)** — currently returns 501. Add if social login is wanted (requires provider app credentials).
- [ ] Use a long, randomly generated `JWT_SECRET` (32+ characters) and rotate it on a schedule.

---

## 8. Content and copy

Several pages are placeholder text.

- [ ] **About page** — fill in the real brand story, team, and values.
- [ ] **Contact page** — add business email, phone number, address, social links, and opening hours.
- [ ] **Home page category slugs** — the category cards link to `/magnets/:slug` routes that don't exist yet. Either add those routes or link them to `/shop?category=...`.
- [ ] **Product images** — replace all `placehold.co` placeholder images with real product photography.
- [ ] **Product catalogue** — review and complete the seeded product list in `apps/api/src/seed.ts`.

---

## 9. SEO and metadata

The app is a SPA with a single `<title>` tag. Search engines will index it poorly.

- [ ] Add per-page `<title>` and `<meta description>` tags (use `react-helmet-async` or Vite's `vite-plugin-html`).
- [ ] Add Open Graph tags for product and home pages (for social sharing previews).
- [ ] Generate a `sitemap.xml` and `robots.txt`.
- [ ] Consider server-side rendering (Next.js) or static pre-rendering if SEO is critical — currently the entire site is a client-rendered SPA.

---

## 10. Legal and compliance (Poland / EU)

Required before accepting real payments from EU customers.

- [ ] **Privacy policy** — required under GDPR. List all data collected (email, address, order history, cookies).
- [ ] **Cookie consent banner** — required if using analytics, marketing, or tracking cookies.
- [ ] **Terms and conditions** — outline ordering, cancellation, returns, and complaints (required under Polish consumer law).
- [ ] **Returns / complaint policy** — 14-day return right for EU consumers.
- [ ] **VAT / invoicing** — determine VAT obligations and whether the system needs to issue VAT invoices (faktury).
- [ ] Add footer links to all legal pages.

---

## 11. Security hardening

- [ ] Set strong, unique values for `JWT_SECRET`, `JWT_REFRESH_SECRET`, and `COOKIE_DOMAIN` in production.
- [ ] Enforce HTTPS — set `secure: true` on cookies in production (already conditional on `NODE_ENV`).
- [ ] Review `sameSite` cookie setting — if frontend and API are on different domains, switch to `sameSite: "none"` + `secure: true`.
- [ ] Add CSRF protection if needed for your deployment topology.
- [ ] Remove or restrict the `0.0.0.0/0` MongoDB Atlas IP allowlist before launch — use your server's static IP.
- [ ] Add input sanitization for any fields rendered as HTML.
- [ ] Set file upload size limits and validate MIME types on the server.

---

## 12. Infrastructure and deployment

- [ ] Set all required environment variables in your hosting provider:
  - API: `MONGODB_URI`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `WEB_ORIGIN`, `COOKIE_DOMAIN`, `NODE_ENV=production`
  - Web: `VITE_API_URL`, `VITE_USE_MOCK=false`
- [ ] Configure a custom domain and SSL certificate.
- [ ] Set up health-check monitoring on `GET /api/v1/health`.
- [ ] Set up error logging (e.g. **Sentry**) on both frontend and backend.
- [ ] Configure CI/CD so pushes to `main` deploy automatically.
- [ ] Back up MongoDB Atlas on a schedule.

---

## Quick-start order of attack

If you're starting from scratch, tackle items in this order:

1. Get the API running locally and seed products → verify `/shop` loads real data
2. Build the order creation endpoint
3. Connect a payment provider in sandbox mode
4. Wire up the Checkout page end-to-end
5. Add email confirmations
6. Fill in all placeholder content and images
7. Handle legal pages
8. Security review + production env vars
9. Deploy and monitor
