---
title: "Step 8: deploy StudyBuddy"
description: Create the production Supabase project, push your migrations, deploy to Vercel with the right environment variables, test it live and run the launch checklist.
sidebar:
  order: 8
---

Time to put StudyBuddy on the internet. You will make a real Supabase project, send your migrations to it, import the repo into Vercel, set the environment variables, and test the live site like a stranger would. Go slowly. This is the step where a rushed click leaks data or breaks sign-in.

## Why bother

"Works on my machine" proves little. Production has a different URL, a different database, real email limits and real visitors. The classic first-deploy failures are all small: the sign-in link still points at `localhost`, an environment variable is missing so every page errors, or the production database has no access rules because the migrations never ran. The steps below close each of those.

## Words you need

| Word | Plain meaning |
|---|---|
| Environment | One place the app runs: your laptop (local), the live site (production), a throwaway copy per pull request (preview). |
| Environment variable | A named setting, such as a URL or key, kept outside the code and set per environment. |
| Production | The real, public version. |
| Preview deploy | Vercel builds a temporary copy of every pull request at its own URL, so you can try a change before merging. |

## 1. Create the production Supabase project

1. Go to the [Supabase dashboard](https://supabase.com/dashboard) and choose **New project**.
2. Name it `studybuddy-prod`. Choose the region **closest to your students**. Hosting the app and database in the same area keeps pages quick.
3. Set a strong database password and save it in a password manager. You will rarely need it, but you cannot read it back later.
4. Turn on two-factor authentication on your Supabase and GitHub accounts now, in each account's security settings.

Wait for the project to finish starting. Details on projects and keys are in [Supabase](/howtovibe/ship/supabase/).

:::tip[A second project for previews]
The Supabase free plan allows two projects. Making a `studybuddy-staging` project the same way, and pointing Vercel's Preview environment at it, means a pull request can never touch real students' data. If you only make one project, treat previews as production-adjacent and do not put real data in until you add a staging one.
:::

## 2. Send your migrations to production

Use the CLI you installed in step 5. Log in, link the folder to your project, then push:

```bash
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase db push
```

`YOUR_PROJECT_REF` is the short id in your project's dashboard URL (also under **Project Settings**). `db push` applies every migration in `supabase/migrations/` that the project has not seen, in order. Your tables, constraint, policies and triggers now exist in production, created from the same files you tested locally. Run `npx supabase db push --help` to see options such as a dry run.

Never edit the production schema by hand in the dashboard. If something needs to change, write a new migration, test it locally, and push it. That way the files in git are always the truth.

### Seed the pods and courses

`db push` sends the schema, not your local `seed.sql`. Open the dashboard's **SQL Editor**, paste the `insert` statements for the six pods and four courses (the same ones as in `supabase/seed.sql`, with no personal data) and run them once.

### Check that access rules came with it

In the dashboard's **Table Editor**, open each of the five tables. Each should show that RLS is enabled. Then, from your terminal, repeat the signed-out test against production, using the **publishable** key from the next section:

```bash
curl "https://YOUR_PROJECT_REF.supabase.co/rest/v1/rooms?select=*" \
  -H "apikey: sb_publishable_••••••••"
```

You should get a permission error or an empty list, not the pods. If you see the pods, stop and fix it before going further.

## 3. Configure sign-in for production

In the dashboard, go to **Authentication**:

| Setting | Value |
|---|---|
| Site URL (URL Configuration) | Your production address. Use the Vercel URL for now, and change it when you add a domain. |
| Redirect URLs | `http://localhost:3000/**` for local work, plus your production address with `/**`. For Vercel previews, the Supabase docs show a pattern like `https://*-YOUR-TEAM-SLUG.vercel.app/**`. Prefer exact paths on production where you can. |
| Email template, Magic Link | The same body as your local template: a link to `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email` |

:::caution[Email limits are real]
Supabase's built-in email sender is meant for testing and has tight limits. For real students you need your own email service set up as **custom SMTP** (Resend and Postmark are common choices), with a domain you control. Without it, sign-in emails may be slow, limited or only reach a few addresses. The groundwork plan for StudyBuddy flags this as a launch blocker, and you should treat it the same way.
:::

Now find the two values the app needs. Open **Project Settings**, then **API Keys** (the **Connect** dialog also shows them):

| Value | Looks like | Goes in |
|---|---|---|
| Project URL | `https://abcdefgh.supabase.co` | `NEXT_PUBLIC_SUPABASE_URL` |
| Publishable key | `sb_publishable_••••` | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` |

There is also a **secret** key (`sb_secret_`, formerly `service_role`). StudyBuddy does not use it. **Do not copy it anywhere.** It skips every access rule.

## 4. Deploy to Vercel

1. In [Vercel](https://vercel.com), choose **Add New**, then **Project**, and import your `studybuddy` GitHub repository. Allow Vercel to see that one repo.
2. Vercel detects Next.js and fills in the build settings. Leave them.
3. Open **Environment Variables** *before* you click Deploy. Add the two variables from the table above. For each, tick **Production**, and **Preview** if you made a staging project (use the staging values there).
4. Click **Deploy**.

Vercel builds the app and gives you a URL like `studybuddy-xxxx.vercel.app`. Open it. `/api/health` should return `{"status":"ok"}`.

:::note[Changing a variable needs a redeploy]
Environment variables are read when a deployment is built. If you add or change one later, redeploy for it to take effect. Details in the [Vercel docs](https://vercel.com/docs/environment-variables) and [Env vars in production](/howtovibe/ship/env-vars-in-production/).
:::

From now on, every push to `main` deploys to production, and every pull request gets its own preview URL. More in [Vercel](/howtovibe/ship/vercel/).

Go back to Supabase and set the **Site URL** to your Vercel address if you have not already, and make sure that address is in the redirect list.

## 5. Test the live site

Open the production URL in a private window and work through it like a user:

- [ ] `/api/health` returns `{"status":"ok"}`.
- [ ] `/pods` while signed out redirects to `/login`.
- [ ] Sign in with a real email address you control. The email arrives, and the link goes to the **live** site, not `localhost`.
- [ ] You land on `/pods` and see six pods.
- [ ] Book a pod. It appears at `/bookings`.
- [ ] Book the same pod and time again. You get the friendly message.
- [ ] Cancel the booking, and book it again.
- [ ] Open the sign-in link a second time. It is refused.
- [ ] A second account cannot see your booking.

If sign-in sends you to `localhost`, the Site URL or the email template is wrong. If every page errors, a variable is missing or you forgot to redeploy. If you see "permission denied" on pods when signed in, the migrations or seed did not reach this project.

Then scan once more against the final code, and look at the deploy log for anything it printed in plain text that should not be there:

```bash
npx vibepatrol
```

## 6. Optional: a custom domain

A `.vercel.app` address is fine for a pilot. If you buy a domain, add it under the project's **Settings**, then **Domains**, and follow Vercel's DNS instructions. Afterwards, update the Supabase **Site URL** and redirect list to the new address, or sign-in links will point at the old one. [Domains](/howtovibe/ship/domains/) explains DNS in plain words.

## 7. If you prefer Cloudflare

Vercel is the default here because it is the shortest path for a Next.js app. Cloudflare is a solid alternative, especially if you want one provider for hosting, domain and DNS. The shape is the same: connect the repo, set the same two environment variables, and update Supabase's Site URL. The details differ, and Next.js on Cloudflare uses an adapter. Read [Cloudflare](/howtovibe/ship/cloudflare/) and [Where to host](/howtovibe/ship/where-to-host/) before choosing.

## 8. Before real students arrive

You have a live app. "Live" is not "ready for strangers". Work through the [launch checklist](/howtovibe/after-launch/launch-checklist/). The StudyBuddy-specific items:

| Item | Why |
|---|---|
| Custom SMTP set up and tested | Built-in email will not survive launch day |
| Backups understood | The free plan does not give you daily backups. Read [Backups](/howtovibe/after-launch/backups/) and decide before you hold real data. |
| Free projects can pause | Supabase free projects can pause after a period of inactivity. Check the current rule and plan for it. |
| Spend caps and billing alerts | See [Costs](/howtovibe/after-launch/costs/) |
| Monitoring | A health check ping and an error tracker, see [Monitoring](/howtovibe/after-launch/monitoring/) |
| Automatic deploys of migrations | The roadmap has a task for this. Today you run `db push` by hand. Doing it in CI is the next level. |

## Where the rest of StudyBuddy goes

The tutorial built the foundation and the first features. Your `docs/roadmap/ROADMAP.md` lists the rest: onboarding, course pages and joining someone else's session. Each is another round of the loop you already know: a branch, a plan, a small change, a diff review, a pull request. Copy the prompts from step 6 and change the goal. When a feature needs a new table, repeat step 5 in full, with RLS and tests in the same migration.

## What you should have now

- A production Supabase project with your migrations applied and RLS on every table.
- A live Vercel deployment with only the two public variables set.
- Magic link sign-in working on the live URL.
- A repeatable way to ship: pull request, checks, merge, deploy.

## Check yourself

- [ ] The live site works end to end with a real email address.
- [ ] Production tables show RLS enabled, and the signed-out curl test returns no pods.
- [ ] No `sb_secret_` or `service_role` value appears in Vercel, your repo or your code.
- [ ] Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are set, and they are the right ones for each environment.
- [ ] Supabase's Site URL and redirect list match the live address.
- [ ] You know your plan for email, backups and costs before real students use it.
- [ ] You read the launch checklist.

## Next

[The launch checklist](/howtovibe/after-launch/launch-checklist/)
