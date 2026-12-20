---
title: "Step 6: sign-in and protected pages"
description: Add magic link sign-in with Supabase and @supabase/ssr, protect pages with a server-side check, and let a student book and cancel a pod.
sidebar:
  order: 6
---

Now the app gets accounts. Students will type their university email, get a link, click it and be signed in. No passwords. Then you will protect the pages and let a signed-in student book a pod. The key lesson is where the "are you signed in?" check lives: **on the server, every time**, not just in the page you see.

## Why bother

A common mistake in AI-built apps is hiding a page in the menu and calling that security. Anyone can type the address. Another is checking sign-in only in browser code, which a visitor can edit or skip. The check that counts runs on the server, using a method that verifies the session with Supabase. Read [Auth](/howtovibe/security/auth/) for the background. Never roll your own login: use a provider, which is what Supabase Auth is here.

## Words you need

| Word | Plain meaning |
|---|---|
| Magic link | A sign-in link emailed to you. Clicking it proves you own the address. |
| Session | The "you are signed in" state, kept in a cookie. |
| Cookie | A small piece of data the browser sends with every request. |
| Server action | A function that runs on the server when a form is submitted. Writes go through these. |
| Server component | A page that runs on the server, so it can read data safely before sending HTML. |
| Proxy | Code that runs before every request. Next.js 16 calls it `proxy.ts`; older versions called it `middleware.ts`. |

## 1. Install and configure

On a new branch:

```bash
git switch main
git pull
git switch -c m0-5-sign-in
npm install @supabase/supabase-js @supabase/ssr zod
```

`@supabase/ssr` is Supabase's helper for keeping the session in cookies in a Next.js app. `zod` checks input on the server. (If `AGENTS.md` says to ask before adding packages, you just did. These three are expected.)

Create `.env.local` in the project root. It is ignored by git, so it never gets committed. Take the values from `npx supabase status`:

```bash
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_••••••••
```

Replace the masked value with the key your local copy printed. Local keys are not secret, but the habit matters: keys live in `.env.local`, never in code. Also make sure `.env.example` lists the same two names **without values**, so other people know what to set. See [Secrets](/howtovibe/security/secrets/).

:::note[Key names have changed]
Supabase now calls the public key the **publishable key** (starts with `sb_publishable_`) and the private one the **secret key** (`sb_secret_`). Older projects and tutorials say `anon` and `service_role`. Both kinds still work for now, but use the new names for new projects. Check the [Supabase API keys docs](https://supabase.com/docs/guides/api/api-keys) if anything differs when you read this.
:::

StudyBuddy needs no secret key at all in this tutorial. That is on purpose: the less code that holds a powerful key, the less can go wrong.

## 2. Make the sign-in email work across devices

By default the link in a Supabase magic link email only works in the same browser that asked for it. Students often request it on a laptop and open the email on their phone, so switch to a link that carries a token hash. Create the template file `supabase/templates/magic_link.html`:

```html
<h2>Sign in to StudyBuddy</h2>
<p><a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email">Sign in</a></p>
<p>If you did not ask for this, ignore this email.</p>
```

Then tell the local config about it in `supabase/config.toml`:

```toml
[auth]
site_url = "http://localhost:3000"

[auth.email.template.magic_link]
subject = "Your StudyBuddy sign-in link"
content_path = "./supabase/templates/magic_link.html"
```

Restart the local stack so it reads the change:

```bash
npx supabase stop
npx supabase start
```

You will repeat this in the hosted project's dashboard in step 8 (Authentication, Email Templates).

## 3. Round one: sign in and out

```text
Read AGENTS.md, docs/security/THREAT-MODEL.md section 6 (authentication plan)
and docs/design/DESIGN.md (the login screen).

Goal: a student can sign in with a magic link and sign out.

Context: use @supabase/ssr. Files, following the folder map:
- src/server/supabase/server.ts: a function that builds a per-request Supabase
  server client from the request cookies, using NEXT_PUBLIC_SUPABASE_URL and
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Import "server-only" at the top.
- src/proxy.ts (this is Next.js 16; the old name was middleware.ts): refreshes
  the session cookie on every request and redirects signed-out visitors from
  /pods, /bookings and /settings to /login.
- src/app/login/page.tsx and a server action that validates the email with Zod
  and calls signInWithOtp.
- src/app/auth/confirm/route.ts: a GET handler that reads token_hash and calls
  verifyOtp({ type: "email", token_hash }), then redirects to /pods. On failure,
  redirect to /login?error=link-expired.
- A sign-out server action.

Constraints:
- Only the publishable key is used. Do not use a secret or service role key.
- Never use getSession() to decide who someone is on the server. Use
  getClaims() (or getUser()).
- The login form accepts only addresses ending in the university domain from
  docs/design/DESIGN.md; show a friendly message otherwise, without contacting
  Supabase.
- Do not log email addresses. Never show raw error text from Supabase.
- No new packages beyond @supabase/ssr and zod.

Done when:
- A Vitest test covers the email schema: valid, wrong domain, upper case, too long.
- npm run lint, npm run typecheck, npm test and npm run build pass.
- You list every file you created.
```

### What the code must contain

The agent's style will vary. Look for these key pieces.

The server client (`src/server/supabase/server.ts`) builds a client from cookies, with the publishable key:

```ts
import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (toSet) => {
          try {
            toSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component: the proxy refreshes the session.
          }
        },
      },
    },
  );
}
```

The confirm route exchanges the emailed token for a session:

```ts
const { error } = await supabase.auth.verifyOtp({ type: "email", token_hash });
```

The proxy refreshes the session and redirects if there is none. It must use `getClaims()` (or `getUser()`), and it must return the response object that carries the refreshed cookies. Returning a different response drops the cookies and silently signs people out.

### Try it

```bash
npx supabase start
npm run dev
```

1. Go to [localhost:3000/login](http://localhost:3000/login) and enter a valid test address.
2. Open the local mail viewer (`npx supabase status` prints its URL). **No email leaves your machine locally.** Open the message and click the link.
3. You should land on `/pods`. Sign out and try `/pods` again: you should be sent to `/login`.
4. Open the sign-in link a second time. It should fail with the "expired" message, because links work once.

Read the diff, commit, open a pull request, merge.

## 4. Round two: pods from the database, with a server check

Now replace the sample data from step 4 with real rows, and make the check explicit:

```text
Read AGENTS.md first.

Goal: /pods shows the real pods from the database to signed-in students only.

Context: use the server client from src/server/supabase/server.ts in a server
component. Query the rooms table as the signed-in student, so Row Level Security
applies. Remove the sample data file.

Constraints:
- At the top of the page, confirm the student is signed in with getClaims() (or
  getUser()) and redirect to /login if not. Do not rely only on the proxy.
- Never use a secret or service role key to read data.
- Handle errors: show "Could not load pods. Try again." and no raw error text.
- Keep the empty state.

Done when:
- /pods lists the six seeded pods when signed in, and redirects when signed out.
- Update the Vitest test that used the sample data, or remove it with a reason.
- npm run lint, npm run typecheck, npm test and npm run build pass.
```

You should still see six pods. They now come from Postgres, filtered by your RLS policy.

## 5. Round three: book and cancel

```text
Read AGENTS.md, docs/design/DESIGN.md (booking sheet and My bookings) and the
error codes section.

Goal: a signed-in student can book a pod for 30 minutes to 2 hours, see their
upcoming bookings at /bookings, and cancel one.

Context: server actions in src/server/actions/bookings.ts. Errors from the
database must be mapped to plain messages in src/lib/errors.ts (overlap is
error code 23P01, "That pod is already booked then. Try another time.").

Constraints:
- Validate the room id, start time and length with Zod on the server first.
- NEVER send user_id from the client. The database fills it from the session.
- Do NOT check "is the slot free?" in app code. Insert and let the database
  constraint say no, then translate the error.
- Cancel by updating status to 'cancelled', never by deleting.
- No chat, no payments, no recurring bookings, no open sessions yet.
- Revalidate /pods and /bookings after a write.

Done when:
- I can book a pod and see it at /bookings.
- A second booking of the same pod and time shows the friendly overlap message.
- Cancelling frees the slot, and I can book it again.
- Vitest covers the Zod schema and the error mapping.
- Lint, typecheck, test and build pass.
```

### Try to break it

This is the fun part. Test it like someone who wants to cheat:

| Try this | You should see |
|---|---|
| Book the same pod and time twice | A friendly "already booked" message, not a crash |
| Book a third upcoming booking | Refused (the booking rules trigger) |
| Open a second browser, sign in as a different test address, open `/bookings` | Only that student's own bookings |
| Open `/bookings` signed out | Redirect to `/login` |
| In the page's form, edit a hidden field to a different `user_id` | No effect. The server ignores it and the database fills it in |

The first row is the double booking race. To really test it, ask your agent for a small script that fires two inserts at once and confirms exactly one succeeds. The constraint guarantees it.

Commit and merge each round on its own branch.

## What you should have now

- Magic link sign-in and sign-out, across devices.
- `/pods`, `/bookings` and `/settings` protected twice: by the proxy and by an explicit server check.
- Booking and cancelling, with every rule enforced in the database.
- No secret key in the code anywhere.

## Check yourself

- [ ] Signing in works through the local mail viewer, and a used link fails.
- [ ] There is a server-side `getClaims()` or `getUser()` check, and no `getSession()` used to trust identity.
- [ ] `grep -rn "SECRET\|service_role" src` finds nothing in app code.
- [ ] A different student cannot see your bookings.
- [ ] Double booking shows a friendly message and creates no second row.
- [ ] `user_id` is never sent by the browser.
- [ ] Every change went through its own branch and pull request, and CI is green.

## Next

[Step 7: scan it and add the scan to CI](/howtovibe/tutorial/07-secure/)
