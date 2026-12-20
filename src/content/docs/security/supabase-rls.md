---
title: Supabase RLS
description: Row Level Security step by step, with copy-paste SQL for the most common app shapes and how to test that it works.
sidebar:
  order: 3
---

Row Level Security (RLS) is a Postgres feature that decides, row by row, who can see or change data. In a Supabase app it is the main lock on your database. This page explains why, then gives you SQL you can copy.

## Why it matters

Supabase lets your frontend talk to the database directly, using a **publishable key** (called the **anon key** in older projects). That key is public: it sits in your site's JavaScript, and anyone can copy it. That is fine, by design, **only** because RLS limits what the key can do.

If a table has RLS off, anyone who opens your site can run something like this from their own laptop and get every row:

```ts
const { data } = await supabase.from("profiles").select("*");
```

No hacking, just one line. People find open Supabase tables with scripts all the time.

## The three layers

From the outside in, a request from the browser must pass three checks:

```text
1. Grant   Is this role allowed to touch the table at all?    (grant ... to authenticated)
2. RLS     Is RLS on? If yes, no rows pass unless a policy allows them.
3. Policy  Which rows may this user see or change?             (using / with check)
```

**Grants changed in 2026.** At the time of writing (December 2026), Supabase no longer exposes new tables in the `public` schema to its Data API automatically. It became the default for new projects from 30 May 2026 and applied to all projects from 30 October 2026 ([changelog](https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically)). So a new table needs an explicit `grant` before the browser can reach it. That does **not** replace RLS: grants say "this role may use the table", RLS says "but only these rows".

## Step 1: turn RLS on for every table

```sql
alter table public.notes enable row level security;
```

With RLS on and no policies, nobody can read or write the table through the API. That is a safe starting point. Your server code using the **secret key** (`service_role` in older projects) still can, because that key skips RLS.

## Step 2: grant the roles you need

Supabase has two roles for browser requests: `anon` (not signed in) and `authenticated` (signed in).

```sql
grant select, insert, update, delete on public.notes to authenticated;
```

Only grant to `anon` if logged-out visitors really need the table.

## Step 3: write policies

A policy is a rule attached to a table. Two words matter:

- **`using`** decides which existing rows a user can see, update or delete.
- **`with check`** decides whether a new or changed row is allowed. It stops a user writing a row that says it belongs to someone else.

`auth.uid()` returns the ID of the signed-in user, taken from their login token.

### Pattern A: each user owns their rows

The most common shape: notes, to-dos, drafts, settings.

```sql
create table public.notes (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.notes enable row level security;

grant select, insert, update, delete on public.notes to authenticated;

create policy "Users can read their own notes"
on public.notes for select
to authenticated
using ( (select auth.uid()) = user_id );

create policy "Users can create their own notes"
on public.notes for insert
to authenticated
with check ( (select auth.uid()) = user_id );

create policy "Users can update their own notes"
on public.notes for update
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );

create policy "Users can delete their own notes"
on public.notes for delete
to authenticated
using ( (select auth.uid()) = user_id );

create index notes_user_id_idx on public.notes using btree (user_id);
```

### Pattern B: anyone signed in can read, only the owner can change

Good for things like public study groups or posts. This assumes a `groups` table with an `owner_id uuid` column, set up like `user_id` above.

```sql
alter table public.groups enable row level security;

grant select, insert, update, delete on public.groups to authenticated;

create policy "Signed-in users can read groups"
on public.groups for select
to authenticated
using ( true );

create policy "Owners can create groups"
on public.groups for insert
to authenticated
with check ( (select auth.uid()) = owner_id );

create policy "Owners can update their groups"
on public.groups for update
to authenticated
using ( (select auth.uid()) = owner_id )
with check ( (select auth.uid()) = owner_id );

create policy "Owners can delete their groups"
on public.groups for delete
to authenticated
using ( (select auth.uid()) = owner_id );
```

If logged-out visitors should see the list too, add a select grant and policy `to anon` as well. Think hard before you do.

## Three details people get wrong

1. **Always write `to authenticated`.** A policy with no `to` part applies to every role, including `anon` (logged-out visitors).
2. **Wrap `auth.uid()` in a select.** Write `(select auth.uid()) = user_id`, not `auth.uid() = user_id`. Both are correct, but the wrapped version lets Postgres work the value out once per query instead of once per row. On big tables that is a large speed-up. Supabase recommends it in its [RLS performance advice](https://supabase.com/docs/guides/database/postgres/row-level-security).
3. **Index the columns your policies filter on**, like `user_id` and `owner_id`. Without an index, every query scans the whole table.

Also: an `update` policy needs a matching `select` policy, or updates quietly change nothing.

## Step 4: test it

Policies are easy to get slightly wrong, so test them like a stranger would.

1. Sign in as user A in your app and create a note.
2. Sign in as user B in a private window. User B must not see A's note.
3. Open the browser's developer console as user B and try to read everything:

   ```ts
   await supabase.from("notes").select("*");
   ```

   You should only get B's rows.
4. Open the Supabase dashboard and check the **Security Advisor**. It lists tables with RLS off and other common problems.
5. Run `npx vibepatrol`. Rule VP005 flags any table in your `.sql` migrations that is created without RLS being enabled.

## Ask your agent for it properly

```md
Create a migration in supabase/migrations for a `notes` table owned by users.
Enable RLS. Grant select, insert, update, delete to authenticated only.
Add one policy per action, each `to authenticated`, using
(select auth.uid()) = user_id, with `with check` on insert and update.
Add an index on user_id. Do not use the service role key anywhere in client code.
```

## Done when

- Every table in `public` has RLS enabled (Security Advisor is clean).
- Every policy names a role with `to`.
- User B cannot read or change user A's rows, tested in the browser.
- `npx vibepatrol` shows no VP005 or VP006 findings.

Read more: [Supabase Row Level Security docs](https://supabase.com/docs/guides/database/postgres/row-level-security). New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Auth](/howtovibe/security/auth/)
