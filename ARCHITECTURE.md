# Architecture notes

## Why no micro-frontends
For an early e-commerce business, micro-frontends add deployment, routing and shared-state complexity. This repository keeps the UI modular while remaining one React application.

## Scaling path
1. Put web static assets behind a CDN.
2. Run multiple stateless API instances behind a load balancer.
3. Use MongoDB Atlas or another managed replica set.
4. Add Redis only when sessions, rate limits, catalogue cache or carts need shared low-latency storage.
5. Move user uploads to S3-compatible object storage and serve them via CDN.
6. Extract payments, image processing or notifications into separate workers/services only when justified.

## Security reminders before production
- Use long random JWT secrets and rotate them.
- Use HTTPS only in production.
- Add CSRF protection for state-changing cookie-authenticated endpoints if your deployment topology requires it.
- Add email verification, password reset and account lockout/abuse monitoring.
- Validate all uploaded files by type and content; set size limits; consider malware scanning.
- Configure payment webhook signature validation with your chosen provider.
- Keep analytics/marketing scripts disabled until valid consent is given.
- Add privacy policy, cookie policy and terms reviewed for the actual business flow.
