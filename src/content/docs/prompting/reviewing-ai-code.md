---
title: Reviewing AI code
description: How to read a diff when you are not an expert, and the red flags that show up again and again in AI-written code.
sidebar:
  order: 4
---

You don't need to understand every line to review AI code well. You need to know where to look and what bad signs look like. This page gives you a short routine and a list of red flags. It is the step most beginners skip, and the one that catches leaked keys, deleted checks and silent breakage before they reach your users.

## What a diff looks like

A diff shows what changed since your last commit. Lines starting with `-` were removed, lines starting with `+` were added.

```bash
git diff
```

```text
diff --git a/src/features/groups/actions.ts b/src/features/groups/actions.ts
@@ -12,6 +12,14 @@ export async function joinGroup(groupId: string) {
+export async function leaveGroup(groupId: string) {
+  const user = await getUser();
+  if (!user) throw new Error("Not signed in");
+  await supabase.from("group_members")
+    .delete()
+    .eq("group_id", groupId)
+    .eq("user_id", user.id);
+}
```

Reading diffs is much easier in an editor. VS Code (and editors built on it, like Cursor) has a Source Control panel that shows each changed file side by side. Most agent apps, including [T3 Code](/howtovibe/agents/t3code/), also show the diff for each turn.

## A five-minute review routine

Do these in order. Stop and ask the agent as soon as something looks wrong.

1. **Check the file list.** Run `git status`. Did it change only the files you expected? A change to "add a button" that touches `package.json`, a migration and the auth config is a warning sign.
2. **Look for deletions.** Scan the red lines first. AI often removes things it thinks are unused: checks, tests, error handling, comments that mattered.
3. **Read the new logic slowly.** For each new function, ask: what does it do if the user isn't signed in? If the input is empty? If the network fails?
4. **Search for the scary stuff.** Keys, `console.log`, `any`, `TODO`, `eslint-disable`, `@ts-ignore`, `.skip(`. See the table below.
5. **Ask the agent to explain.** If a line makes no sense to you, ask: "Explain lines 20 to 35 of actions.ts in plain English. Why is this needed?" A good change can be explained. If the explanation is vague, be suspicious.

Then run the app and the checks. Reading and running catch different problems.

## Red flags in AI code

| Red flag | What it looks like | Why it's bad |
| --- | --- | --- |
| A secret in the code | `const key = "sk-ant-••••••••3f2a"` | Anyone who sees the code (or the browser) can use it. See [Secrets](/howtovibe/security/secrets/). |
| A server key sent to the browser | `NEXT_PUBLIC_` or `VITE_` in front of a secret name | Those prefixes mean "bundle this into the website". |
| Database rules turned off | `disable row level security`, or a policy `using (true)` | Anyone can read or change everyone's data. See [Supabase RLS](/howtovibe/security/supabase-rls/). |
| Checks only in the browser | Hiding a button instead of checking on the server | Users can call your API directly. See [Auth](/howtovibe/security/auth/). |
| Tests deleted or skipped | `it.skip(`, removed test files, `expect` lines deleted | The agent "fixed" the failing test by removing it. |
| Errors swallowed | `catch (e) {}` with nothing inside | Things fail silently, and you never find out why. |
| Type checks silenced | `as any`, `@ts-ignore`, `eslint-disable` | The checker found a real problem and the agent hid it. |
| New packages you didn't ask for | New lines in `package.json` | More code to trust, update and pay for in bundle size. Some suggested names don't even exist. |
| Made-up functions or APIs | A method that the library doesn't have | It "looks right" but fails at runtime. Check the library's docs. |
| Copy-paste duplication | The same 30 lines in three files | Next bug fix will only reach one of them. |
| Hard-coded values | `localhost:3000`, a real email, a user ID | Works on your machine only, or leaks personal data. |
| Leftover debug code | `console.log(user)` | Can print personal data into logs or the browser console. |
| Huge unrelated changes | Reformatted files, renamed variables everywhere | Hides the real change, makes review impossible. |

:::danger[Slow down for these]
Any change to auth, payments, database policies, migrations, environment variables or CI deserves a line-by-line read, every time. These are the places where one wrong line leaks everything.
:::

## Let tools do the boring part

You are not the only reviewer. Use machines for what they're good at:

- **Lint, typecheck and tests** catch broken code and many silly mistakes. Run them on every change. See [Tests and checks](/howtovibe/structure/tests-and-checks/).
- **vibepatrol** scans for the security mistakes AI tools make most (leaked keys, keys in browser code, open databases). Run it before every push:

  ```bash
  npx vibepatrol
  ```

  See [Scan with vibepatrol](/howtovibe/security/scan-with-vibepatrol/).
- **A second agent** that didn't write the code makes a surprisingly good reviewer, because it hasn't seen the reasoning and has no reason to defend it. See [Orchestration](/howtovibe/agents/orchestration/) for how to set that up, and the review prompts in the [prompt library](/howtovibe/prompting/prompt-library/).

## Don't fix every comment

A reviewer, human or AI, that is asked to find problems will always find something. If you act on every suggestion, you end up with extra layers and tests for things that can't happen. Ask reviewers to sort findings by severity and to skip style nitpicks. Fix the real bugs and security issues first.

## Check yourself

- You ran `git status` and every changed file makes sense for the task.
- You read the deleted lines, not only the added ones.
- No keys, no `NEXT_PUBLIC_`/`VITE_` secrets, no skipped tests, no empty `catch`.
- Lint, typecheck, tests and `npx vibepatrol` all pass.
- You could explain the change to a friend in two sentences.

Diff, RLS and lint are in the [glossary](/howtovibe/reference/glossary/).

## Next

[When it goes wrong](/howtovibe/prompting/when-it-goes-wrong/)
