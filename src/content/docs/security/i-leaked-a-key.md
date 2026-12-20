---
title: I leaked a key
description: What to do in the first ten minutes after a secret key reaches GitHub or the browser. Rotate first, clean up later.
sidebar:
  order: 7
---

Breathe. This happens to many people, including experienced engineers. What matters is the next ten minutes. This page is the short version of the [vibepatrol guide](https://github.com/abdullahafaq/vibepatrol/blob/main/docs/I-LEAKED-A-KEY.md).

:::danger[Rotate first, clean up later]
Deleting the file, force-pushing or making the repo private does not make the key safe. Bots scan public GitHub commits within minutes, and anything that was in your browser bundle may already be copied. The only real fix is to make the old key stop working.
:::

## Why rotating beats deleting

Think of a house key. If you drop it in the street, wiping the pavement does not help. You change the lock. **Rotating** a key means creating a new one and disabling the old one. Once the old key is dead, every copy of it is useless.

## The next 10 minutes

1. **Revoke or rotate the key** at the provider (table below). Create a new one, then delete or disable the old one.
2. **Put the new key somewhere safe:** in `.env.local` (git-ignored) and your host's secret settings. Never back in the code. See [Secrets](/howtovibe/security/secrets/).
3. **Redeploy** so your live app uses the new key. See [Env vars in production](/howtovibe/ship/env-vars-in-production/).
4. **Check usage and billing** for the last few days. Look for spikes, regions you do not use or models you never call.
5. **Set a spending limit or alert** if the provider offers one.

## Where to rotate

| Provider | Where to go |
|---|---|
| Anthropic | [Console, API keys](https://console.anthropic.com/settings/keys) |
| OpenAI | [Platform, API keys](https://platform.openai.com/api-keys) |
| Stripe | [Dashboard, API keys](https://dashboard.stripe.com/apikeys): use "Roll key" on the secret key |
| AWS | [IAM, Security credentials](https://console.aws.amazon.com/iam/home#/security_credentials): deactivate, then delete the access key |
| GitHub | [Settings, Developer settings, Tokens](https://github.com/settings/tokens): delete the token |
| Supabase | Dashboard, your project, Project Settings, API Keys. See the [Supabase API keys docs](https://supabase.com/docs/guides/api/api-keys) |
| Firebase / Google Cloud | [Service accounts](https://console.cloud.google.com/iam-admin/serviceaccounts): delete the leaked key, create a new one |

With Supabase, the newer **secret key** can be replaced by creating a new one and deleting the old. With legacy keys, rotating the JWT secret replaces both the anon and service role keys and signs everyone out.

:::note
A Firebase web API key (the one starting `AIza` in your Firebase config) is designed to be public. Your Security Rules are what protect the data. Not on the list? Search "your provider rotate API key". Every serious provider has a way.
:::

## Then clean up git history

Once the key is dead, removing it from history is about tidiness, not safety. The standard tool is [git filter-repo](https://github.com/newren/git-filter-repo). It rewrites history, so first make a backup or a fresh clone, tell anyone else on the repo (they will need to re-clone), and expect to force-push.

To remove a whole file such as a committed `.env` from every commit:

```bash
git filter-repo --invert-paths --path .env
```

GitHub can still hold old commits in pull requests and forks. Follow GitHub's guide, [Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).

Then run the scanner again:

```bash
npx vibepatrol
```

See [Scan with vibepatrol](/howtovibe/security/scan-with-vibepatrol/).

## Stop it happening again

- Run `npx vibepatrol` before you push, or add it to [CI](/howtovibe/ship/ci/).
- Never give a secret a public prefix like `NEXT_PUBLIC_` or `VITE_` (VP002).
- Make sure `.env*` is in `.gitignore` (VP003).
- Turn on [GitHub secret scanning and push protection](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning). It blocks many known key formats at push time.
- Use one key per app and set spending limits at every provider that has them.

## Done when

- The old key is revoked and the new one is live.
- You checked usage and billing for odd activity.
- A spending alert or cap is set.
- `npx vibepatrol` is clean.

New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Where to host](/howtovibe/ship/where-to-host/)
