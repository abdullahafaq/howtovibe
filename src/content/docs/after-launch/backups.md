---
title: Backups
description: Your code is on GitHub, but your users' data isn't. How to back up your database and, more importantly, prove you can restore it.
sidebar:
  order: 2
---

A backup is a copy of your data kept somewhere separate, so you can get it back after a mistake. Your code is already backed up: it lives in git and on GitHub. Your **database** is not. If a user's study groups vanish, git can't bring them back.

## Why it matters

Things that really happen to small apps:

- You ask your agent to "clean up the database" and it runs `delete from sessions;` without a `where`.
- A migration drops a column you still needed.
- A bug overwrites every user's profile with the same name.
- A free-plan project is paused and you can't remember the password to restore it.

Each of these is a shrug if you have a recent backup you know how to restore. Without one, your users' data is gone, and you have to email them to say so.

:::note[The rule pros follow]
A backup you have never restored is a hope, not a backup. The restore test is the important part.
:::

## What your host does for you

At the time of writing (December 2026), from the [Supabase backups docs](https://supabase.com/docs/guides/platform/backups):

| Supabase plan | Automatic backups |
|---|---|
| Free | None you can rely on. Supabase recommends exporting your data yourself with `supabase db dump`. |
| Pro | Daily backups, kept for 7 days. Restored from the dashboard, not downloadable directly. |
| Team | Daily backups, kept for 14 days. |
| Point-in-Time Recovery (add-on) | Restore to any moment, down to about two minutes. Costs extra (roughly $100 a month for 7 days at the time of writing). |

Other databases (Neon, Cloudflare D1, Turso, Firebase) each have their own rules. Read the backup page for yours and write down what it says in your `docs/infra/INFRA.md`.

## Make your own backup (works on every plan)

You'll use the [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started). If you set it up in [Ship: Supabase](/howtovibe/ship/supabase/), you're ready. If not, install it and link your project:

```bash
npx supabase login
npx supabase link --project-ref your-project-ref
```

Your project ref is the random-looking ID in your Supabase dashboard URL.

Then dump three files: the roles, the structure (schema) and the data.

```bash
mkdir -p backups
npx supabase db dump --linked -f backups/roles.sql --role-only
npx supabase db dump --linked -f backups/schema.sql
npx supabase db dump --linked -f backups/data.sql --use-copy --data-only
```

:::danger[Backups are full of personal data]
`data.sql` contains every user's email and everything they stored. Never commit it to git, never put it in a public folder, and never paste it into an AI chat. Add `backups/` to your `.gitignore` right now:

```bash
echo "backups/" >> .gitignore
```

Keep the files somewhere private and encrypted, such as an encrypted drive or a private cloud folder only you can open.
:::

How often? A sensible default for a small app: once a week, and always **before** you run a risky migration or let an agent touch the database.

## Test the restore

Do this once now, then again every few months. The point is to prove the backup works and that you know the steps.

1. Make a **new, empty** Supabase project (or start a local one with `npx supabase start`, which needs Docker).
2. Restore into it with `psql`, using the connection string from the new project's **Connect** button:

   ```bash
   psql --single-transaction --variable ON_ERROR_STOP=1 \
     --file backups/roles.sql \
     --file backups/schema.sql \
     --command 'SET session_replication_role = replica' \
     --file backups/data.sql \
     --dbname "postgresql://postgres:YOUR-PASSWORD@db.your-new-project.supabase.co:5432/postgres"
   ```

   Type the password in your terminal only. Don't save this command in a file or a chat.
3. Open the new project's Table Editor. Are the rows there? Do the row counts roughly match production?
4. Check RLS is still on for every table in the copy (see [Supabase RLS](/howtovibe/security/supabase-rls/)).
5. Delete the test project when you're done, because it holds real user data.

Write the steps you actually used into `docs/infra/INFRA.md` under "Restore the database". groundwork's [infra phase](/howtovibe/toolkit/groundwork/) leaves a heading for exactly this.

## Migrations are part of your backup

If your database structure lives in migration files (`supabase/migrations/*.sql`) committed to git, you can always rebuild the **empty** database from scratch. That's half of a backup for free. It's one more reason never to change tables by clicking in the dashboard. See [Ship: Supabase](/howtovibe/ship/supabase/).

## What about files and images?

If users upload files to Supabase Storage, Cloudflare R2 or similar, those aren't in your database dump. For a small app, a sensible default is to accept that risk at first and write it down. Once uploads matter, look at your storage provider's versioning or copy options.

## Done when

- [ ] You know what automatic backups your plan gives you (and wrote it in your infra doc).
- [ ] You've made a manual dump of roles, schema and data.
- [ ] `backups/` is in `.gitignore` and the files are stored privately.
- [ ] You've restored a backup into a fresh project and seen your data there.
- [ ] You have a reminder to back up weekly and before risky changes.

## Next

[Costs](/howtovibe/after-launch/costs/)
