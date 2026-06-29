# Afi

Pivot-safe foundation for the Afi AI app. Phase 0 of the [30-day roadmap](https://github.com/) — repo, stack, CI, and a deployable skeleton with env/secrets handling.

## Stack

| Layer    | Choice                                   | Why |
|----------|------------------------------------------|-----|
| Framework| Next.js 15 (App Router) + React 19       | One repo for UI **and** server routes — keeps the Claude API key server-side from day one. |
| Language | TypeScript (strict)                      | Type safety end to end. |
| Styling  | Tailwind v4                              | Fast, zero-config UI. |
| AI       | `@anthropic-ai/sdk` (pre-wired)          | Claude integration entry point for Phase 1 (AFI-3). |
| Validation | Zod                                    | Runtime-checked env + (later) request schemas. |
| CI       | GitHub Actions                           | lint · typecheck · test · build on every push/PR. |
| Staging  | GitHub Pages (static export)             | Public URL today with no extra vendor credentials. |

Full rationale and trade-offs: [`docs/adr/0001-stack-decision.md`](docs/adr/0001-stack-decision.md).

## Develop

```bash
pnpm install
cp .env.example .env.local   # fill in ANTHROPIC_API_KEY when you reach Phase 1
pnpm dev                     # http://localhost:3000
```

## Quality gates (same as CI)

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build      # produces ./out (static export)
```

## Secrets / env

- `.env.example` documents every variable. Real values live in `.env.local`
  (gitignored) for local dev, and in the host's secret store / GitHub repo
  secrets in CI/deploy.
- `lib/env.ts` validates the server environment with Zod (`getServerEnv`) and
  fails loudly on a missing/invalid key. **Never** prefix a secret with
  `NEXT_PUBLIC_` — that ships it to the browser.

## Deploy / staging

`main` auto-deploys to GitHub Pages via `.github/workflows/deploy.yml`
(static export, no secrets at build time). Health check: `/health.json`.

> **Phase 1 note (AFI-3):** server-side Claude calls need a server runtime.
> At that point staging moves off static Pages to Vercel/Render — a vendor +
> credential decision flagged for the CEO. See the ADR.
