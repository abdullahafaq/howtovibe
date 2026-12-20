---
title: "Step 4: your first feature, with the build loop"
description: Build a health check and a pods page using the prompt shape, small steps, a diff review and a pull request, before any database exists.
sidebar:
  order: 4
---

This is the step where you learn the habit that matters most in the whole course: **plan, make one small change, run it, read the diff, commit.** Everything else is a variation. You will use it to build two small things: a health check (a URL that says "I am alive") and a Pods page that lists the study pods. The pods are hard-coded for now. The database arrives in step 5.

## Why bother

If you ask an agent for "the whole booking feature", it writes 40 files at once. Some are wrong, you cannot tell which, and when something breaks you have no idea where. Small steps keep each change reviewable in a few minutes and make mistakes cheap to undo. Read [Small steps](/howtovibe/prompting/small-steps/) and [Reviewing AI code](/howtovibe/prompting/reviewing-ai-code/) for the long version.

## The loop

```text
 plan  ->  small change  ->  run it  ->  read the diff  ->  commit
   ^                                                           |
   +-----------------------------------------------------------+
```

You will go round it twice.

## Round 1: the health check

### 1. Make a branch

```bash
git switch -c m0-1-health-check
```

### 2. Ask for a plan first

Open your agent in the project and send this. Note that it asks for a plan and **no code yet**:

```text
Read AGENTS.md and docs/HANDBOOK.md. We are starting the first roadmap task.

Goal: add a health check at GET /api/health that returns HTTP 200 with
{ "status": "ok" }, with a test.

Context: this is a Next.js App Router project with Vitest set up. Look at
docs/roadmap/ROADMAP.md, task M0.1, for the acceptance criteria.

Constraints: do not write any code yet. Do not add packages. Tell me which files
you would create or change, and how you will test it.

Done when: I have a plan of fewer than 10 lines that I can approve.
```

You should see a short plan: one new route file under `src/app/api/health/` and one test file. If it proposes adding a package, a database call or a dashboard, say no and ask for the smaller version.

### 3. Approve one small change

```text
Plan approved. Implement it now. Only touch the route file and its test.
Then run npm run lint, npm run typecheck and npm test, and show me the results.
```

### 4. Run it yourself

Do not trust "it works". Check:

```bash
npm run dev
```

In a second terminal:

```bash
curl -i http://localhost:3000/api/health
```

You should see `HTTP/1.1 200 OK` and a body of `{"status":"ok"}`. Your agent's code may use a slightly different style from any example. The behaviour is what matters.

### 5. Read the diff

```bash
git status
git diff
```

For a change this small you can read every line. Ask yourself:

| Question | Good sign | Bad sign |
|---|---|---|
| Did it touch only what I asked? | Two or three files | Edits to `package.json`, config, or unrelated pages |
| Is there anything secret or odd? | No | Hard-coded URLs or keys, `console.log` of data |
| Is there a test, and does it test something? | It calls the route and checks the status | A test that only says `expect(true)` |
| Did it delete anything? | No | Removed tests or lint rules "to make it pass" |

Then commit:

```bash
git add .
git commit -m "feat: add health check endpoint"
```

## Round 2: the Pods page

### 1. Branch, then plan with the full prompt shape

```bash
git switch main
git switch -c m1-pods-page
```

```text
Read AGENTS.md first.

Goal: a page at /pods that lists the six study pods, each showing
name, building, capacity and whether it has a whiteboard.

Context: the data model is in docs/design/DESIGN.md (the rooms table). The
database does not exist yet, so use a typed array of six sample pods in
src/lib/sample-pods.ts and read it in a server component at src/app/pods/page.tsx.
Follow the folder map in AGENTS.md.

Constraints:
- No database, no auth, no new packages.
- Server component. No "use client".
- Use Tailwind classes only. Plain, mobile-first, readable.
- Show an empty state ("No pods are open yet") if the list is empty.
- Do not build booking. That is a later task.

Done when:
- /pods shows six pods in the browser.
- A Vitest test checks that the sample list has six pods with unique names.
- npm run lint, npm run typecheck, npm test and npm run build all pass.
- Tell me every file you created or changed.
```

Let it write the plan if it offers one, approve, and let it build. This time the change is a few files, so review more carefully.

### 2. Run it and look

```bash
npm run dev
```

Visit [localhost:3000/pods](http://localhost:3000/pods). You should see six pods. Resize the window to phone width. It should still be readable.

### 3. Review the diff

```bash
git diff --stat
git diff
```

Look for these specific red flags, which AI code often has:

- A `"use client"` line at the top of `page.tsx` that was not needed.
- A new dependency in `package.json` you did not agree to.
- A leftover `TODO` or a function that returns fake data and is described as finished.
- The whole file rewritten when you asked for one change.

If something is off, do not fix it by hand yet. Tell the agent exactly what is wrong:

```text
You added "use client" to src/app/pods/page.tsx. AGENTS.md says server components
by default. Remove it and confirm the page still works. Change nothing else.
```

### 4. Commit and open a pull request

```bash
git add .
git commit -m "feat: add pods page with sample data"
git push -u origin m1-pods-page
```

On GitHub, open the pull request that the push offers. CI should run and go green. Merge it with a normal **merge commit** once it does. (The `m0-1-health-check` branch goes the same way; push and merge it first.) See [Git workflow](/howtovibe/structure/git-workflow/).

Then update your local `main`:

```bash
git switch main
git pull
```

:::tip[If the agent goes in circles]
If you have asked for the same fix three times and it still fails, stop. Revert with `git restore .` or `git switch main`, start a fresh agent session, and describe the problem again with the exact error. [When it goes wrong](/howtovibe/prompting/when-it-goes-wrong/) explains why.
:::

## What you should have now

- `GET /api/health` returns `{"status":"ok"}`.
- `/pods` lists six sample pods.
- Two merged pull requests, each small enough to read in minutes.
- Roadmap task M0.1's health check done. Tick it in `docs/roadmap/ROADMAP.md` and mention in the pull request what remains (deploy and error tracking come in step 8).

## Check yourself

- [ ] You asked for a plan before code, and you approved it.
- [ ] Every change had its own branch, commit and pull request.
- [ ] You ran the app yourself and saw both the health check and `/pods` work.
- [ ] You read both diffs and can say what each file does.
- [ ] CI is green on `main`.
- [ ] You can write the four parts of a prompt (goal, context, constraints, done when) from memory.

## Next

[Step 5: the database, with migrations and access rules](/howtovibe/tutorial/05-database/)
