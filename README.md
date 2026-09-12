# MIMI Print Studio — Full-stack starter

A lightweight TypeScript e-commerce starter for a Polish custom-printing business.

See [Deployment and services](DEPLOYMENT.md) for the current deployment procedure and configuration,
and [Remaining work](TODO.md) for known gaps. The starter descriptions below have not all been updated.

## Stack

- React + Vite + TypeScript
- React Router + TanStack Query
- Tailwind CSS
- Node.js + Express + TypeScript
- MongoDB + Mongoose
- JWT auth in HTTP-only cookies
- bcrypt password hashing
- Zod validation
- Helmet, CORS, compression, rate limiting

## Included

- Minimal cream/beige boutique homepage inspired by the supplied mockup
- Product catalogue and product detail pages
- Local guest cart with quantity editing
- Checkout shell
- Email/password register/login/logout
- Account endpoint + saved-address model
- Order, product, cart, bulk-quote and user models
- Bulk quote API and form
- Payment provider abstraction + webhook placeholder
- Admin-ready role field
- Dockerfiles + docker-compose with MongoDB

## Run locally

1. Copy environment files:
   - `cp apps/api/.env.example apps/api/.env`
   - `cp apps/web/.env.example apps/web/.env`
2. Install: `npm install`
3. Start MongoDB locally, or use `docker compose up mongo -d`
4. Seed sample products: `npm run seed -w apps/api`
5. Run everything: `npm run dev`
6. Open `http://localhost:5173`

## Payments

The project contains a payment abstraction, but does **not** contain live credentials or a real payment processor integration. For Poland, connect a provider that supports BLIK and cards, and confirm Apple Pay support for your merchant setup. Never store raw card data or CVV in MongoDB.

## Google/Facebook login

The UI/API are structured so OAuth can be added cleanly, but real Google/Facebook OAuth requires provider app IDs, secrets, callback URLs and consent-screen configuration. Email/password auth is implemented in this starter.

## Architecture

This is deliberately a modular monolith, not micro-frontends or microservices. The frontend and API deploy independently, and modules can later be extracted if traffic or team size justifies it.
