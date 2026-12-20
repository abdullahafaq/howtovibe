---
title: Vercel
description: Import a GitHub repo into Vercel, set env vars per environment, use preview deploys, and know the Hobby plan's rules.
sidebar:
  order: 3
---

Vercel builds and hosts your app straight from GitHub. Push code, and a few minutes later it is live. It is the easiest home for a Next.js app.

## Why it matters

Vercel makes deploying so easy that people ship before checking the settings. Two things catch beginners: secrets set in the wrong place, and using the free plan for a business it does not allow.

## Deploy from GitHub

1. Push your project to GitHub. See [Git workflow](/howtovibe/structure/git-workflow/).
2. Make a Vercel account and choose **Add New, Project**.
3. Pick **Import Git Repository** and select your repo. Vercel detects the framework (Next.js, Vite, Astro and so on) and fills in the build settings.
4. Add your environment variables (next section) **before** you press Deploy.
5. Press **Deploy**. You get a live address ending in `vercel.app`.

From then on, every push to your main branch deploys to production.

## Env vars per environment

Vercel keeps three environments, and you choose which each variable applies to:

| Environment | When it is used |
|---|---|
| Production | Your live site (the main branch) |
| Preview | Every other branch and pull request |
| Development | When you run `vercel dev` locally |

In **Project Settings, Environment Variables**, add each name and value. Use a **different** Supabase project or test keys for Preview, so a pull request can never touch real user data. Mark secrets as **Sensitive** where Vercel offers it, which hides the value after you save it.

Remember the prefix rule: a name starting with `NEXT_PUBLIC_` is copied into browser code. Never use it on a secret. See [Secrets](/howtovibe/security/secrets/). Changing a variable only affects new deployments, so redeploy after you change one. More in [Env vars in production](/howtovibe/ship/env-vars-in-production/). Official page: [Vercel environment variables](https://vercel.com/docs/environment-variables).

## Preview deploys

Every pull request gets its own temporary live copy with its own link. Use it to check a change in a real browser before you merge, and to share a work in progress. Tell your agent to open a pull request per task and look at the preview. See [Git workflow](/howtovibe/structure/git-workflow/).

## The Hobby plan

Vercel's free plan is called Hobby. At the time of writing (December 2026) it is meant for personal, non-commercial use. If your app earns money or is for a company, check the plan terms and likely move to a paid plan. Read the current [Hobby plan page](https://vercel.com/docs/plans/hobby) and [fair use guidelines](https://vercel.com/docs/limits/fair-use-guidelines).

Also know that Vercel can pause a Hobby account that goes over its included usage, so watch your usage page. See [Costs](/howtovibe/after-launch/costs/).

## Done when

- Your app is live on a `vercel.app` address.
- Env vars are set for Production and, separately, for Preview.
- No secret has a `NEXT_PUBLIC_` prefix.
- You read the Hobby terms and they fit your project.

New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Supabase](/howtovibe/ship/supabase/)
