---
title: Env vars in production
description: Where secrets live when your app is live, how to keep development, preview and production apart, and how to rotate safely.
sidebar:
  order: 6
---

On your laptop, secrets live in `.env.local`. Once your app is live, that file does not exist there. This page covers where production secrets live and how to keep each environment separate.

## Why it matters

A common disaster: a developer tests with production keys, a bug writes junk into the real database, or a leaked test setup exposes real user data. Separate environments, each with its own keys, make mistakes small.

## The rule

> Secrets live in your host's dashboard (or CLI), never in your code, never in git.

```text
Laptop          .env.local              (git-ignored)
Preview         host dashboard, Preview (test keys, test database)
Production      host dashboard, Production (real keys)
```

Your code only reads the names, like `process.env.ANTHROPIC_API_KEY`. See [Secrets](/howtovibe/security/secrets/) for the prefix rule: anything with `NEXT_PUBLIC_`, `VITE_` and similar prefixes is copied into browser code, so only put public values there.

## Where to set them

| Host | How |
|---|---|
| Vercel | Project Settings, Environment Variables. Pick Production, Preview, Development per variable. See [Vercel](/howtovibe/ship/vercel/) |
| Cloudflare | `npx wrangler secret put NAME`, or the dashboard under your Worker's Settings. See [Cloudflare](/howtovibe/ship/cloudflare/) |
| Supabase Edge Functions | Dashboard, or the CLI's `supabase secrets` commands. Check the [docs](https://supabase.com/docs/guides/functions/secrets) |
| GitHub Actions | Repo Settings, Secrets and variables, Actions. See [CI](/howtovibe/ship/ci/) |

## Keep environments apart

1. **Two Supabase projects**, one for development and previews, one for production. See [Supabase](/howtovibe/ship/supabase/).
2. **Test keys** for payments and email in Preview. Many providers offer test mode.
3. **Different AI keys** per environment, each with its own spending alert. See [AI features](/howtovibe/security/ai-features/).
4. **Keep `.env.example` up to date**, so everyone, and your agent, knows which names exist.

## Changing a value

- On most hosts a new value only reaches **new** deployments. Redeploy after you change one.
- To rotate a key: create the new one at the provider, set it in the host, redeploy, check the app works, then delete the old key. If the old one leaked, revoke it straight away. See [I leaked a key](/howtovibe/security/i-leaked-a-key/).

## Checklist before launch

- [ ] Production has its own keys, not your test ones.
- [ ] No secret has a public prefix.
- [ ] The Supabase secret key is only in server settings.
- [ ] `.env*` is git-ignored and `npx vibepatrol` is clean.
- [ ] Every variable in `.env.example` is set in production.

## Done when

- Every secret is set in the host, not in code.
- Development, preview and production use different keys.
- You can rotate a key without changing code.

New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[CI](/howtovibe/ship/ci/)
