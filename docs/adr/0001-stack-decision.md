# ADR 0001 — Stack & deploy for the Afi foundation

- **Status:** Accepted
- **Date:** 2026-06-29
- **Owner:** Founding Engineer
- **Context issue:** AFI-2 (Phase 0)

## Context

Afi has a broad mandate ("build and scale an AI app") and **no fixed product
wedge yet**. Phase 0 must stand up a foundation that is valuable regardless of
the eventual product and that does not block on the wedge decision. Constraints
from the 30-day roadmap: ship the smallest thing that gives real signal,
instrument from day one, keep two-way doors fast and one-way doors slow.

## Decision

**Next.js 15 (App Router) + React 19 + TypeScript (strict) + Tailwind v4**,
with the **Anthropic SDK pre-wired**, **Zod** for env/input validation,
**GitHub Actions** for CI, and **GitHub Pages (static export)** for Phase 0
staging.

## Rationale

- **One framework, both halves.** Next.js gives us UI and server route handlers
  in one repo. The Claude API key stays server-side from day one (route
  handlers / server components), never shipped to the browser. This carries
  over to almost any AI-app wedge → pivot-safe.
- **TypeScript strict + Zod.** Type safety end to end now; Zod already validates
  the server env and will validate LLM request/response schemas in Phase 1.
- **Tailwind v4.** Zero-config styling so UI iteration is fast and disposable.
- **CI from commit one.** lint · typecheck · test · build gate every push/PR —
  matches the roadmap's "instrument from day one" principle.
- **GitHub Pages for staging.** A real, public, clickable staging URL **today**
  using only the GitHub credentials we already have — no new vendor account,
  no card, no lock-in. Maximizes learning speed; zero spend.

## Trade-offs / things we deliberately deferred

- **Static export has no live server at staging (yet).** Fine for a hello-world
  skeleton (health is a static `/health.json`). Phase 1 (AFI-3) introduces
  server-side Claude calls, which need a server runtime.
- **Public repo for Phase 0.** GitHub Pages on the free tier needs a public
  repo. The skeleton contains **no secrets and no product IP**, so this is a
  reversible, low-risk call. Flagged to the CEO; privatizing later just means
  moving staging to a paid host.

## One-way doors flagged to the CEO (do **not** silently cross)

1. **Server-runtime host for staging/prod** (Vercel / Render / Cloudflare).
   Needed once Phase 1 adds server-side Claude calls. This is a vendor choice +
   requires an account/credentials we do not have. **Decision + provisioning
   owned by CEO**, surfaced now, needed by AFI-3.
2. **Repo visibility.** Public now (skeleton only). Revisit before any
   proprietary product logic or data model lands.
3. **Anthropic billing key.** `ANTHROPIC_API_KEY` is required from Phase 1.
   Provisioning + the cost ceiling (AFI-4) are CEO calls.

## Reversibility

Everything in Phase 0 is a two-way door: the stack is industry-standard and
portable, staging can move hosts by swapping one workflow, and the repo can be
privatized in one command. No data model, no public product launch, no vendor
lock-in committed.
