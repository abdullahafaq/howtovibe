---
title: "Step 5: the database, migrations and access rules"
description: Create StudyBuddy's tables with Supabase migrations, stop double bookings in the database, lock every table with Row Level Security and test it all locally.
sidebar:
  order: 5
---

This is the most important step for safety. You will create the tables, make the database itself refuse double bookings, and write the rules that decide who can see which rows. All of it is done locally first, in files you can read and review, and nothing touches a real project yet.

## Why bother

Supabase lets the browser talk straight to your database using a **publishable key** (the old name was `anon` key). That key is public by design: anyone can open your site's code and copy it. The only thing between a stranger and your students' data is **Row Level Security (RLS)**: rules inside Postgres that say which rows each user may read or change. Without RLS, or with sloppy rules, the whole table is open. This is the number one way vibe-coded Supabase apps leak. Read [Supabase RLS](/howtovibe/security/supabase-rls/) alongside this step.

You also meet a second idea: some rules must hold even if your page code has a bug. "Two people cannot hold the same pod at the same time" is one. The app cannot enforce it by checking "is it free?" and then saving, because two requests can both pass the check before either saves. The database must do both in one step.

## Words you need

| Word | Plain meaning |
|---|---|
| Migration | A numbered SQL file that changes the database. You keep them in git, so the database has a history like your code. |
| RLS | Row Level Security. Per table, "may this user touch this row?" |
| Policy | One RLS rule for one action (select, insert, update, delete). |
| Grant | Which columns and actions a role may use at all, before policies are even checked. |
| Exclusion constraint | A rule that rejects a row if it clashes with an existing one, for example an overlapping time range on the same pod. |

More in the [glossary](/howtovibe/reference/glossary/).

## 1. Set up Supabase locally

You need [Docker Desktop](https://www.docker.com/products/docker-desktop/) running, because the Supabase CLI runs a small copy of Supabase on your machine. Then, on a new branch:

```bash
git switch -c m0-3-database
npm install supabase --save-dev
npx supabase init
npx supabase start
```

`init` creates a `supabase/` folder with `config.toml`. `start` takes a few minutes the first time, then prints local URLs and keys. Run `npx supabase status` any time to see them again. The local **Studio** (a web page for browsing your database) is at the URL it prints, usually `http://127.0.0.1:54323`.

:::note[Commands may differ slightly]
The CLI changes between versions. If a command in this course is not accepted, run it with `--help`, or paste the error to your agent. The commands here were checked against the Supabase docs in December 2026.
:::

## 2. Migration one: the tables

```bash
npx supabase migration new schema
```

This creates an empty file like `supabase/migrations/20261220120000_schema.sql`. Now hand the job to your agent:

```text
Read AGENTS.md, then docs/design/DESIGN.md section 4 (data model) and
docs/architecture/adr/ (the double booking decision).

Goal: fill the empty migration supabase/migrations/*_schema.sql with the StudyBuddy
tables: profiles, rooms (the study pods), courses, enrolments and bookings.

Context: follow the schema sketch in DESIGN.md exactly: same table and column
names, types, checks and defaults. bookings must reject overlapping confirmed
bookings for the same room with an exclusion constraint (gist, tstzrange, needs
the btree_gist extension). user_id columns default to auth.uid() so the client
never sends them.

Constraints:
- Only edit that one migration file, plus supabase/seed.sql.
- Enable row level security on EVERY table in this same migration.
- Do not create policies yet. That is the next migration.
- No booking_members table yet (joining sessions is a later task).
- Seed supabase/seed.sql with Pods 1 to 6 (Main Library, Level 2) and four
  courses (CS102, CS201, EC101, MA110). No personal data.

Done when:
- npx supabase db reset runs with no errors.
- I can see all five tables in Studio, each marked with RLS enabled.
- You tell me which parts of the SQL enforce: no overlap, 30 minute to 2 hour
  length, and half-hour boundaries.
```

### What the SQL must contain

Your agent's version will differ in style. Check for these key pieces:

```sql
create extension if not exists btree_gist with schema extensions;

create table public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  display_name  text not null default 'New student'
                check (char_length(display_name) between 2 and 40),
  onboarded_at  timestamptz,
  created_at    timestamptz not null default now()
);

create table public.bookings (
  id          uuid primary key default gen_random_uuid(),
  room_id     uuid not null references public.rooms (id),
  user_id     uuid not null default auth.uid()
              references public.profiles (id) on delete cascade,
  course_id   uuid references public.courses (id),
  starts_at   timestamptz not null,
  ends_at     timestamptz not null,
  is_open     boolean not null default false,
  note        text check (char_length(note) <= 140),
  status      text not null default 'confirmed'
              check (status in ('confirmed', 'cancelled')),
  created_at  timestamptz not null default now(),
  constraint bookings_length check (
    ends_at - starts_at between interval '30 minutes' and interval '2 hours'
  ),
  constraint bookings_open_needs_course check (not is_open or course_id is not null),
  -- No two confirmed bookings for the same pod may overlap.
  constraint bookings_no_overlap exclude using gist (
    room_id with =,
    tstzrange(starts_at, ends_at, '[)') with &&
  ) where (status = 'confirmed')
);

alter table public.profiles enable row level security;
alter table public.bookings enable row level security;
-- ...and the same for rooms, courses and enrolments
```

Why `'[)'`? It means "from the start, up to but not including the end", so a booking that ends at 11:00 and one that starts at 11:00 do **not** clash. Why `where (status = 'confirmed')`? So a cancelled booking frees the slot for someone else.

:::caution[If you see no exclusion constraint]
If the agent used a trigger or an app-side "is it free?" query instead, reject it and re-run the prompt. This is the part most likely to be quietly wrong. The groundwork example explains the reasoning in its [ADR 0003](https://github.com/abdullahafaq/groundwork/blob/main/examples/studybuddy/docs/architecture/adr/0003-prevent-double-booking-with-exclusion-constraint.md).
:::

Run `npx supabase db reset` yourself and open Studio. Every table should show RLS enabled, and `rooms` and `courses` should have your seed rows.

## 3. Migration two: the access rules

```bash
npx supabase migration new access_rules
```

```text
Read AGENTS.md and docs/security/THREAT-MODEL.md section 7 (authorisation rules).

Goal: fill supabase/migrations/*_access_rules.sql so each table allows exactly what
the threat model table says, and nothing else.

Context: the schema migration already exists and must NOT be edited. Only the
role "authenticated" gets access; "anon" gets none. Use the helper-free style
where you can (plain policies); the threat model's section 7 has the full version.

Constraints:
- First: revoke all on all tables in schema public from anon and authenticated.
- Then grant only the needed operations and COLUMNS (for example, a student may
  update only profiles.display_name and onboarded_at, and bookings.status).
- Every policy compares to (select auth.uid()), never bare auth.uid().
- Students can read only their own bookings and enrolments for now.
- A booking insert requires user_id = the signed-in user, status 'confirmed',
  and, if course_id is set, that the student is enrolled on that course.
- Cancelling: the host may change status to 'cancelled' only, before the start.
- No delete policy on bookings or profiles.
- A trigger creates a profiles row when an auth user is created. Put trigger
  functions in a private schema, security definer, with search_path set to ''.
- A before-insert trigger on bookings enforces: starts within the next 7 days,
  between 08:00 and 22:00 Europe/London, and at most 2 upcoming confirmed
  bookings per student.

Done when:
- npx supabase db reset runs clean.
- You list each table with: who can read, insert, update, delete.
- You explain, in one line each, what the grants do and what the policies do.
```

### What the SQL must contain

```sql
revoke all on all tables in schema public from anon, authenticated;

grant select on public.profiles, public.rooms, public.courses,
                public.enrolments, public.bookings to authenticated;
grant update (display_name, onboarded_at) on public.profiles to authenticated;
grant insert (course_id) on public.enrolments to authenticated;
grant delete on public.enrolments to authenticated;
grant insert (room_id, course_id, starts_at, ends_at, is_open, note)
  on public.bookings to authenticated;
grant update (status) on public.bookings to authenticated;

create policy "profiles: read yourself"
  on public.profiles for select to authenticated
  using ( id = (select auth.uid()) );

create policy "rooms: signed-in students see active pods"
  on public.rooms for select to authenticated
  using ( is_active );

create policy "bookings: read your own"
  on public.bookings for select to authenticated
  using ( user_id = (select auth.uid()) );

create policy "bookings: book as yourself"
  on public.bookings for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and status = 'confirmed'
    and (
      course_id is null
      or exists (
        select 1 from public.enrolments e
        where e.course_id = bookings.course_id
          and e.user_id = (select auth.uid())
      )
    )
  );

create policy "bookings: host cancels before the start"
  on public.bookings for update to authenticated
  using ( user_id = (select auth.uid()) and status = 'confirmed' and starts_at > now() )
  with check ( user_id = (select auth.uid()) and status = 'cancelled' );
```

How to read it:

- **`(select auth.uid())`** is "the id of whoever is signed in". Wrapping it in `select` lets Postgres work it out once per query instead of once per row, which keeps things fast. Always write it this way.
- **`using`** says which existing rows the user may touch. **`with check`** says what the row must look like after the change. Insert policies only have `with check`.
- **No policy for `anon`, and no grants** means a signed-out visitor gets nothing, even with the public key.
- **Column grants** mean that even a student's own booking cannot have its `user_id` or `room_id` changed afterwards.

The profile trigger and booking rules trigger are plain `plpgsql` functions. Check that each one has `security definer set search_path = ''` and uses fully qualified names such as `public.bookings`. A `security definer` function runs with the owner's power, so an unsafe one is a way around RLS.

:::tip[A rule you will add later]
The groundwork example also refuses sign-ups from any email outside the university domain, inside the database, because the public key lets anyone call Supabase Auth directly. For the tutorial you check the domain in the sign-in form in step 6. Adding the database check is a good follow-up task; the SQL is in [THREAT-MODEL.md](https://github.com/abdullahafaq/groundwork/blob/main/examples/studybuddy/docs/security/THREAT-MODEL.md) section 7.4.
:::

## 4. Prove it with tests

Rules you have not tested are rules you hope work. Ask for tests that fail if the rules break:

```text
Goal: add pgTAP tests in supabase/tests/ that prove the database rules.

Constraints: tests must run with npx supabase test db and clean up after
themselves (begin ... rollback). Do not change any migration.

Done when these pass:
- RLS is enabled on every table in schema public.
- Two confirmed bookings for the same room that overlap fail with error 23P01.
- Back-to-back bookings (one ends when the next starts) succeed.
- A cancelled booking's slot can be booked again.
- A signed-in student cannot read another student's booking.
- A third upcoming booking by one student is refused.
```

```bash
npx supabase test db
```

Every test should pass. The core of the overlap test is short, so you can read it:

```sql
select throws_ok(
  $$ insert into public.bookings (room_id, user_id, starts_at, ends_at)
     values (:room, :student, :t10, :t11) $$,
  '23P01',
  null,
  'overlapping confirmed booking is rejected'
);
```

The placeholder names above stand for values the test sets up. Your agent's test will look different, and that is fine as long as the cases in the list exist.

## 5. See the public key being refused

Get your local URL and publishable key from `npx supabase status` (older CLI versions call it the anon key). Then try reading the pods **as a signed-out visitor**:

```bash
curl "http://127.0.0.1:54321/rest/v1/rooms?select=*" \
  -H "apikey: PASTE_LOCAL_PUBLISHABLE_KEY_HERE"
```

You should get a "permission denied" error or an empty list, **not** the six pods. That is the proof that the public key alone gets a stranger nothing. This key is only for your local copy, so pasting it into your own terminal is safe. Never paste real project keys into chat tools or commit them.

Finally, commit:

```bash
git add supabase package.json package-lock.json
git commit -m "feat: add schema, access rules and database tests"
git push -u origin m0-3-database
```

Open a pull request. CI should stay green. If the groundwork `ci.yml` has a database job, it runs your tests there too.

## What you should have now

```text
supabase/
├── config.toml
├── migrations/   *_schema.sql  and  *_access_rules.sql
├── seed.sql
└── tests/        pgTAP tests
```

## Check yourself

- [ ] `npx supabase db reset` runs with no errors, and Studio shows your seed pods and courses.
- [ ] RLS is on for all five tables.
- [ ] `bookings_no_overlap` exists and uses an exclusion constraint, not app code.
- [ ] Every policy uses `(select auth.uid())`.
- [ ] `anon` has no grants, and the curl check does not return pods.
- [ ] `npx supabase test db` passes, including the overlap case.
- [ ] You can explain the difference between a grant and a policy.
- [ ] Nothing is in the repo that looks like a real key.

## Next

[Step 6: sign-in and protected pages](/howtovibe/tutorial/06-auth/)
