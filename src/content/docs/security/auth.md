---
title: Auth
description: Use a login provider, understand sessions, and check who the user is on the server, every time. Never roll your own.
sidebar:
  order: 4
---

Auth is short for two things. **Authentication** is "who are you?" (logging in). **Authorisation** is "are you allowed to do this?" (permissions). Vibe-coded apps usually get the first one roughly right and the second one wrong.

## Why it matters

Two real patterns:

- An AI builds a login page that stores passwords in the database as plain text, "just for now". The database leaks, and every user who reused that password elsewhere is exposed.
- An app hides the "Delete group" button for people who don't own the group. The API route behind it never checks. Anyone who opens the browser's network tab can delete any group.

Both are avoided by two rules: **use a provider** and **check on the server**.

## Rule 1: use a provider, don't roll your own

Login is full of traps: password hashing, reset emails, session expiry, brute-force protection, email verification, OAuth (the "Sign in with Google" flow). Providers have spent years on these. You will not beat them in an afternoon, and neither will your AI agent.

| Provider | Good fit when | Notes |
|---|---|---|
| Supabase Auth | You already use Supabase for the database | Works with RLS through `auth.uid()`. The default in this course. |
| Clerk | You want ready-made sign-in screens and user management | Hosted, has a free tier. Pairs with any database. |
| Auth.js or Better Auth | You want an open-source library inside your own app | More setup, more control. You run the database. |
| Firebase Auth | You use Firebase | Pair it with proper Security Rules. |

Pick the one that matches your database and move on. Don't let an agent write a custom login system, even if you ask for "something simple".

:::caution[Things you should never write yourself]
Password hashing, password storage, session token generation, "remember me" cookies, password reset tokens. If your code contains any of these, stop and use the provider's version.
:::

## Sessions in plain words

When you log in, the provider gives your browser a **session**: a signed token, usually stored in a cookie. On each request, the browser sends it back. The server checks the signature to confirm the token is real and not edited, then reads the user ID from it.

Two things follow from that:

1. The browser can always be lied to. Anything the frontend says ("I'm an admin", "this is my group") must be checked by the server.
2. Checking means **verifying the token**, not just reading it.

## Rule 2: check on the server, every time

Every server route, server action or API handler that reads private data or changes anything must:

1. Find out who the user is, using the provider's server-side check.
2. Refuse if nobody is logged in.
3. Check this user is allowed to touch **this specific thing**.

Here is what that looks like with Supabase in a Next.js route handler, using `@supabase/ssr`. Supabase's docs say to use `getClaims()` on the server, because it verifies the token's signature. They warn not to trust `getSession()` in server code, because it reads the cookie without checking it ([Supabase Next.js auth guide](https://supabase.com/docs/guides/auth/server-side/nextjs)).

```ts
// app/api/groups/[id]/route.ts
import { createClient } from "@/lib/supabase/server";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const supabase = await createClient();

  // 1. Who is this? (verifies the token)
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  // 2. Nobody logged in: stop.
  if (!userId) {
    return Response.json({ error: "Not signed in" }, { status: 401 });
  }

  // 3. Only delete if this user owns the group.
  const { error, count } = await supabase
    .from("groups")
    .delete({ count: "exact" })
    .eq("id", id)
    .eq("owner_id", userId);

  if (error) return Response.json({ error: "Could not delete" }, { status: 500 });
  if (count === 0) return Response.json({ error: "Not found" }, { status: 404 });

  return new Response(null, { status: 204 });
}
```

The exact helper names depend on how your project was set up, so ask your agent to follow the current Supabase guide. The shape (who, refuse, allowed?) is what matters.

With Supabase you get a second safety net: [RLS policies](/howtovibe/security/supabase-rls/) apply even if your route forgets step 3. Use both. Belt and braces.

## Protecting pages

Redirecting logged-out users away from `/dashboard` is good for user experience. It is **not** the security. The data behind the page must still be protected by server checks and RLS, because someone can call your API without ever loading the page.

## A short checklist for every new route

Paste this into your prompt when you ask an agent to build an API route:

```md
For this route:
- Get the user on the server with the provider's verified check.
- Return 401 if there is no user.
- Check the user owns or is allowed to change this record. Return 403 or 404 if not.
- Never trust user IDs, roles or prices sent from the browser.
- Validate the request body (types, lengths) before using it.
```

## Other good habits

- **Turn on email confirmation** in your provider, so people can't sign up as someone else's address.
- **Use the provider's rate limits** on sign-in and password reset.
- **Keep the login signing secret secret.** If your setup has one (like `AUTH_SECRET` or `JWT_SECRET`), generate it with `openssl rand -base64 32` and keep it in env variables. vibepatrol rule VP012 flags weak or hardcoded ones.
- **Don't put roles in user-editable fields.** If a user can edit their profile, they can edit an `is_admin` column in it too, unless your policies stop them.

## Check yourself

- You used a provider; no code in your project hashes passwords.
- Every route that changes data checks the user on the server with a verified call.
- Every route checks ownership, not just "logged in".
- You tested a route by calling it as a different user and it refused.

New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[AI features](/howtovibe/security/ai-features/)
