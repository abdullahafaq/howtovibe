---
title: Monitoring
description: Know when your app breaks before your users tell you. Error tracking, uptime checks and logs, set up in an afternoon.
sidebar:
  order: 1
---

Your app is live. Now it will break in ways you never saw on your laptop: a user with an old phone, a slow database, an expired key. Monitoring means you find out first, with enough detail to fix it.

You need three things, and all three have free options:

| What | Answers the question | Sensible free default |
|---|---|---|
| **Error tracking** | "What crashed, for whom, on which line?" | [Sentry](https://sentry.io) |
| **Uptime check** | "Is the site up right now?" | [UptimeRobot](https://uptimerobot.com) or [Better Stack](https://betterstack.com) |
| **Logs** | "What did the server actually do?" | Your host's built-in logs (Vercel, Cloudflare, Supabase) |

## Why it matters

Without monitoring, this is what happens. Sign-up breaks on Friday night because a migration renamed a column. Nobody gets an error message they can report. People just leave. You find out on Monday when a friend says "your app's been broken for days". You check the code and have no idea which request failed or why.

With monitoring, you get an email on Friday night saying "TypeError in `createProfile`, 14 users affected, started 21:04", with the line of code. That's a ten-minute fix instead of a lost weekend of users.

## 1. Error tracking with Sentry

Error tracking catches crashes in the browser and on the server, groups identical ones together, and emails you when a new one appears.

At the time of writing (December 2026), Sentry's free Developer plan includes 5,000 errors a month, one user and 30 days of history. Check the [Sentry pricing page](https://sentry.io/pricing/) for current limits. For a student project that is plenty.

Set it up:

1. Make a free account at [sentry.io](https://sentry.io) and create a project for your framework.
2. In your project folder, run the setup wizard. For Next.js:

   ```bash
   npx @sentry/wizard@latest -i nextjs
   ```

   The wizard installs the SDK and adds config files. Other frameworks are listed in the [Sentry platform docs](https://docs.sentry.io/platforms/).
3. The wizard may write an auth token into a file such as `.env.sentry-build-plugin`. That is a secret. Check it is in your `.gitignore` before you commit (see [Secrets](/howtovibe/security/secrets/)).
4. Deploy, then trigger a test error (the wizard usually adds an example page for this). Confirm it shows up in Sentry.
5. In Sentry, open **Alerts** and make sure you get an email for new issues.

:::caution[Don't send personal data to Sentry]
Error reports can include request data. Leave Sentry's "send default PII" setting off unless you have a reason, and never log passwords, tokens or full card numbers. If your app has users in the UK or EU, mention error tracking in your privacy notice.
:::

**When to pick something else:** if you already use a host with good error views (for example Vercel's Observability tab or Cloudflare's Workers logs), you can start there and add Sentry when you outgrow it. PostHog and Bugsnag are alternatives. Pick one and stop shopping.

## 2. Uptime checks

An uptime monitor visits your site every few minutes from outside and emails you if it stops answering. It catches things error tracking can't: an expired domain, a paused database, a host outage.

At the time of writing (December 2026):

- [UptimeRobot](https://uptimerobot.com/pricing/) free plan: 50 monitors, checked every 5 minutes, allowed for personal and commercial projects.
- [Better Stack](https://betterstack.com/pricing) free plan: 10 monitors and heartbeats, plus one status page.

Set one up:

1. Sign up and add an **HTTP(S)** monitor for your production URL, for example `https://yourapp.com`.
2. Add a second monitor for a page that touches the database, such as `/api/health`, so you know the whole stack works, not just the homepage. Ask your agent: "Add a `/api/health` route that runs one cheap database query and returns 200 if it works, 500 if not. No auth needed, return no data."
3. Set alerts to go to your email (and your phone, if the app supports it).

:::tip
On the Supabase free plan, projects with very little activity get paused after about a week. A daily health check that queries the database keeps real traffic flowing, but it isn't guaranteed to prevent a pause. If people depend on the app, a paid plan is the honest fix. See [Costs](/howtovibe/after-launch/costs/).
:::

## 3. Logs

Logs are the lines your server prints while it works. When something goes wrong and Sentry has no error, logs are where you look.

| Host | Where the logs are |
|---|---|
| Vercel | Project, then **Logs**. Or run `vercel logs <deployment-url>`. |
| Cloudflare Workers | Dashboard, then your Worker, then **Logs**. Or stream live with `npx wrangler tail`. |
| Supabase | Project, then **Logs** (API, Postgres, Auth and Edge Functions each have their own). |

Good habits:

- Log **events**, not data: `"booking created", { bookingId }` is useful. Logging the whole user object puts emails and maybe tokens in your logs.
- Never log secrets, passwords or full request headers (they contain session cookies).
- Free plans keep logs for a short time. At the time of writing (December 2026), Vercel Hobby keeps runtime logs for one hour and Pro for one day ([Vercel Hobby plan](https://vercel.com/docs/plans/hobby)). If you need to investigate something, do it soon, or send errors to Sentry, which keeps them longer.

## Put it all together

```text
User hits a bug
      │
      ├──► Sentry catches the error ──► email: "new issue"
      │
      └──► Site goes down entirely ──► uptime monitor ──► email: "site is down"
                                                          │
You open the host's logs to see what happened ◄───────────┘
```

Write down where each of these lives in your project's README or `docs/infra/INFRA.md` (groundwork's [infra phase](/howtovibe/toolkit/groundwork/) creates that file), so future you knows where to look at 2am.

## Check yourself

- [ ] A test error shows up in Sentry and you got an email about it.
- [ ] An uptime monitor watches your production URL and a health route.
- [ ] You know where your host's logs are and have looked at them once.
- [ ] Your error tracker and logs don't record passwords, tokens or keys.
- [ ] The Sentry auth token (if any) is gitignored.

## Next

[Backups](/howtovibe/after-launch/backups/)
