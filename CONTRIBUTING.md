# Contributing to MIMI Print Studio

This document covers everything you need to get from a fresh clone to a working
local environment, and how to submit your work for review.

## Prerequisites

| Tool | Required version | Notes |
| --- | --- | --- |
| Node.js | 22.22.3 or newer (Node 22 line), or 24.8+ | Earlier 22.x versions break the e2e runner |
| Docker Desktop | Any recent version | Used to run MongoDB locally |
| Git | Any recent version | |

## Get access

You will receive a GitHub collaborator invite by email. Accept it before cloning.
You do not need to fork the repository — work directly in branches.

## Clone and install

```sh
git clone https://github.com/YOUR_ORG/mimi-shop.git
cd mimi-shop
npm install
```

## Configure your environment

Copy both example files and fill them in:

```sh
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

The only value you must set before running anything is `VITE_CLERK_PUBLISHABLE_KEY`
in `apps/web/.env` — see the Clerk setup section below.

**Never commit `.env` files.** They are gitignored. Your local credentials stay on
your machine and have no connection to the production environment.

## Set up Clerk (required)

The frontend initialises Clerk on startup, even when running in mock mode, so a
development Clerk key is always required.

1. Create a free account at [clerk.com](https://clerk.com).
2. Create a new application (name it anything, e.g. `mimi-dev`).
3. In the Clerk dashboard go to **API Keys**.
4. Copy the **Publishable key** (`pk_test_...`) into `apps/web/.env`:
   ```
   VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
   ```
5. If you are working on code that calls the API with authentication, also copy
   the **Secret key** (`sk_test_...`) into `apps/api/.env`:
   ```
   CLERK_SECRET_KEY=sk_test_...
   CLERK_PUBLISHABLE_KEY=pk_test_...
   ```

This is your own isolated Clerk development instance. It has no connection to the
production instance and no access to real user accounts.

## Start MongoDB

```sh
docker compose up mongo -d
```

This runs a local MongoDB instance at `mongodb://localhost:27017/mimi_shop`.
Your data is completely separate from the production database.

## Seed sample products

```sh
npm run seed -w apps/api
```

This populates your local database with the sample product catalogue. It deletes
existing products before inserting, so it is safe to run again at any time.

## Run the app

```sh
npm run dev
```

The frontend opens at `http://localhost:5173` and the API runs at
`http://localhost:4000`.

By default (`VITE_USE_MOCK=true` in `apps/web/.env`) the frontend uses local mock
data and does not call the API. This is enough for most UI work.

To run the frontend against the local API, set `VITE_USE_MOCK=false` in
`apps/web/.env` and restart.

## Service credentials by work area

You only need to set up additional services if you are working in those areas.
Everything else can stay as the placeholder value from `.env.example`.

| Area | Service | Where to get a free account |
| --- | --- | --- |
| Auth flows, sign-in/out | Clerk | clerk.com (see setup above) |
| Payment / checkout | Stripe | dashboard.stripe.com → test mode |
| Image uploads | Cloudinary | cloudinary.com → free tier |
| Order / notification emails | Resend | resend.com → free tier |

For Stripe local webhook testing, install the [Stripe CLI](https://stripe.com/docs/stripe-cli)
and run `stripe listen --forward-to localhost:4000/api/v1/payments/webhook` to get
a local `STRIPE_WEBHOOK_SECRET`.

## Run the e2e tests

The e2e suite requires Node 22.22.3+ (check with `node --version`) and a valid
`VITE_CLERK_PUBLISHABLE_KEY` in `apps/web/.env`. Chromium downloads automatically
on the first run.

```sh
npm run test:e2e --workspace apps/web
```

The runner starts Vite in mock mode so the API and MongoDB are not needed.
See [apps/web/E2E.md](apps/web/E2E.md) for headed mode and more details.

## Branch and PR workflow

```
main          ← protected; no direct pushes
  └─ feature/your-feature-name
  └─ fix/short-description
  └─ chore/short-description
```

1. Pull the latest `main` before starting:
   ```sh
   git checkout main && git pull
   ```
2. Create a branch:
   ```sh
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes with clear messages.
4. Push and open a pull request against `main` on GitHub.
5. Fill in the PR description: what changed, why, and how to test it.
6. The CI check runs automatically — fix any build failures before requesting review.
7. At least one approval is required before merging.

Keep PRs focused. A PR that changes one thing is easier to review than one that
changes five.

## Creating issues

Use [GitHub Issues](../../issues) to report bugs, ask questions, or propose
changes before starting work on them. For anything non-trivial, open an issue
first so the approach can be agreed before code is written.

A useful bug report includes:
- What you expected to happen
- What actually happened
- Steps to reproduce
- Node version, OS, and browser if relevant

## Project layout

```
mimi-shop/
├── apps/
│   ├── api/        Node.js + Express + TypeScript backend
│   └── web/        React + Vite + TypeScript frontend
├── packages/
│   └── shared/     Shared TypeScript types
├── ARCHITECTURE.md Architecture decisions and scaling notes
├── DEPLOYMENT.md   Production deployment procedure and service configuration
└── TODO.md         Known gaps and pending work
```

## Security reminders

- Do not commit `.env` files or paste credentials anywhere in the repository.
- Do not use production credentials locally. Use development/test keys from each service.
- If you accidentally commit a secret, tell the repository owner immediately so it
  can be rotated — do not just delete the commit.
