# Next.js template

This is a Next.js template with shadcn/ui.

# Important Documentation
For UI components:
https://ui.shadcn.com/

For Animations:
https://motion.dev/docs

For Multilanguage Support:
https://next-intl.dev/

# Development

Requires Node 22 (`nvm use` picks it up from `.nvmrc`) and pnpm, which comes from the
`packageManager` field in `package.json` — run `corepack enable` once if `pnpm` is missing.

```bash
pnpm install
pnpm dev
```

Before pushing, run what CI runs:

```bash
pnpm lint && pnpm typecheck && pnpm build
```

# Deployment

Production is **Vercel**, deployed from `main` by the `Deploy to Production` job in
`.github/workflows/ci.yml`, only after `Quality Checks` passes.
DNS lives at Cloudflare in DNS-only mode (grey cloud) — Cloudflare does not proxy this site, so
caching and TLS are Vercel's.

| Trigger | Result |
| --- | --- |
| Open a PR against `main` | `CI / Quality Checks` runs lint + typecheck + build. Nothing is deployed |
| Merge to `main` | The same checks, then a production deploy to `www.oniric-labs.com` |
| Run the `CI` workflow by hand from `main` | Same as a merge: checks, then redeploy |

`CI / Quality Checks` is a required check, so a red build blocks the merge. Push straight to `main`
and you bypass it — use a PR.

**Setup (once):** the deploy job needs three repository secrets (GitHub → Settings → Secrets and
variables → Actions), and fails naming the missing one:

| Secret | Where to find it |
| --- | --- |
| `VERCEL_TOKEN` | Vercel → Account Settings → Tokens |
| `VERCEL_ORG_ID` | Vercel → team Settings → General → Team ID |
| `VERCEL_PROJECT_ID` | Vercel → the project → Settings → General → Project ID |

`vercel.json` turns off Vercel's own Git deploys of `main`, so production never deploys twice.
Reconnecting the repo in Vercel (project → Settings → Git) brings back PR preview URLs.

**Environment variables:** none. The site is static content; the contact form and its n8n webhook were removed in the 2026 redesign.

**Domains:** `www.oniric-labs.com` is the one indexed origin (`SITE_URL` in `src/lib/seo.ts`); the bare
domain redirects to it. `oniriasolutions.com` and `www.oniriasolutions.com`, the company's old domain,
must stay in the Vercel project as 308 redirects to `www.oniric-labs.com`, so old links and rankings
carry over. Keep that domain registered, and don't touch its MX records: mail still uses them.

**Rollback:** Vercel dashboard → Deployments → pick the last good one → Instant Rollback. No git
revert needed.

**Self-hosting escape hatch:** `Dockerfile`, `docker-compose.yml` and the
`Deploy to self-hosted VPS (manual)` workflow run this app behind a Cloudflare Tunnel on a VPS.
That workflow is `workflow_dispatch`-only and is **not** part of normal deploys; it needs the
`DEPLOY_*` secrets and a `.env` on the server holding `CLOUDFLARE_TUNNEL_TOKEN`.
