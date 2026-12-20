---
title: "Step 7: scan it and add the scan to CI"
description: Run vibepatrol on StudyBuddy, cause and fix a real finding, work through a manual checklist and make GitHub scan every pull request.
sidebar:
  order: 7
---

Your app works. Before it goes anywhere near the internet, you check it the way a cautious engineer would: scan for the common mistakes, try to break your own access rules, and make the scan run automatically so you cannot forget. The scanner is [vibepatrol](/howtovibe/toolkit/vibepatrol/), a command-line tool that runs entirely on your machine and sends nothing anywhere.

## Why bother

Code that works is not the same as code that is safe. The usual failures are boring: a secret in a file that gets committed, a table with RLS left off, a private key exposed through a `NEXT_PUBLIC_` variable that ships to every visitor's browser. The agent wrote code that ran, so nobody looked twice. See [The big ten](/howtovibe/security/the-big-ten/) for the full list, and [Scan with vibepatrol](/howtovibe/security/scan-with-vibepatrol/) for more on reading results.

## 1. Run the scan

From the project root, on a new branch:

```bash
git switch main
git pull
git switch -c chore-security-scan
npx vibepatrol
```

You need Node.js 20 or newer. No install, no sign-up. A clean StudyBuddy should end with a line like `No issues found`, plus a reminder that a clean scan is not a full security review. If it finds something, read each finding: it says what is wrong, why it matters and how to fix it. Fix anything critical or high before moving on.

## 2. Cause a finding on purpose

You learn the output fastest by seeing it fail. This is safe because you do it on a branch and throw it away. Create a throwaway migration with a table that forgets RLS:

```bash
echo "create table public.notes (id uuid primary key, body text);" > supabase/migrations/99999999999999_scan_demo.sql
npx vibepatrol
```

You should see a **high** finding, `VP005` ("Supabase table without Row Level Security"), pointing at that file, and the scan should exit with an error. Read the explanation:

```bash
npx vibepatrol explain VP005
```

It tells you the fix: turn on RLS, then add policies. Now delete the demo file and scan again:

```bash
rm supabase/migrations/99999999999999_scan_demo.sql
npx vibepatrol
```

Back to clean. Notice also that vibepatrol never prints a whole secret, only the known prefix and the last four characters. Never paste a real key into a file just to test a scanner.

:::danger[Do not commit the demo]
Run `git status` and make sure the demo file is gone before you commit.
:::

## 3. The other checks, by hand

A scanner catches patterns. It cannot know your app's rules. Go through this list once. Each item is something real apps get wrong:

| Check | How |
|---|---|
| `.env.local` is not tracked | `git ls-files \| grep env` shows only `.env.example` |
| No secret in git history | `git log --all -p \| grep -i "sb_secret\|service_role"` prints nothing |
| No secret in a public variable | Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` carry the prefix |
| RLS on every table | Studio shows it on all five tables, and `npx supabase test db` still passes |
| Your cheat attempts fail | Repeat the "try to break it" table from step 6 |
| Dependencies are sane | `npm audit` shows nothing critical; if it does, ask your agent for the smallest safe upgrade |
| Errors do not leak | Trigger an error and confirm the page shows a friendly message, not a stack trace or SQL |

If one fails, give the agent the exact finding and a tight prompt:

```text
Goal: fix the vibepatrol finding below and nothing else.

Context: [paste the full finding, including file and line]

Constraints: do not weaken, skip or delete any RLS policy, test or CI check to
make it pass. Do not add packages. Do not touch unrelated files.

Done when: npx vibepatrol reports no finding for this rule, and
npx supabase test db, npm test and npm run build still pass.
Explain the fix in two sentences.
```

If you ever find a real secret in your history, stop and follow [I leaked a key](/howtovibe/security/i-leaked-a-key/): **rotate it first**, clean up second.

## 4. Make GitHub run it for you

You want the scan on every push and pull request, so a bad change cannot be merged quietly. Two routes:

- **groundwork's `ci.yml` may already run vibepatrol.** Look for `vibepatrol` in `.github/workflows/ci.yml`. If it is there, you are done.
- **Otherwise**, let vibepatrol write the workflow:

```bash
npx vibepatrol init
```

It creates `.github/workflows/vibepatrol.yml` and never overwrites an existing file. The workflow uses the published action:

```yaml
name: vibepatrol
on: [push, pull_request]

permissions:
  contents: read
  security-events: write
  actions: read

jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: abdullahafaq/vibepatrol@v0
        with:
          fail-on: high
```

The job fails on anything **high** or worse. Uploading findings to the GitHub Security tab works on public repos and on private repos with GitHub Code Security turned on. Elsewhere the upload is skipped with a warning and the check still runs; you can also set `sarif: false`. More in [CI](/howtovibe/ship/ci/) and the [vibepatrol CI docs](https://github.com/abdullahafaq/vibepatrol/blob/main/docs/CI.md).

Commit, push and open a pull request. The checks should go green:

```bash
git add .github
git commit -m "chore: run vibepatrol in CI"
git push -u origin chore-security-scan
```

Now prove CI can fail. On a scratch branch, add the demo migration again, push it, and watch the check go red. Close that pull request without merging. A check you have never seen fail is a check you cannot trust.

:::tip[Require the checks]
In the repository's **Settings**, under **Branches** (or **Rules**), require the CI and vibepatrol checks to pass before merging into `main`. Then nobody, including you at 2 a.m., can merge a red change by accident. See [Git workflow](/howtovibe/structure/git-workflow/).
:::

## 5. Ask a second agent to review

The agent that wrote the code is the worst reviewer of it. Start a **fresh session**, ideally with a different model, and give it a narrow, adversarial job:

```text
Goal: review the access rules and auth code of this repo as an attacker would.

Context: read AGENTS.md, docs/security/THREAT-MODEL.md, supabase/migrations/,
src/server/ and src/proxy.ts.

Constraints: do NOT change any files. Report only.

Done when: you list, ranked by severity, anything that lets one student see or
change another student's data, bypass a booking rule, or trust the browser
instead of the server. For each, give the file, the line and a suggested fix.
If you find nothing, say what you checked.
```

Treat its list as leads, not truth. Verify each one yourself before changing anything. See [Orchestration](/howtovibe/agents/orchestration/).

## What you should have now

- A clean `npx vibepatrol` run.
- A workflow that runs the scan on every push and pull request.
- Evidence that the scan fails when it should.
- A manual checklist you have worked through once.

## Check yourself

- [ ] `npx vibepatrol` reports no critical or high findings.
- [ ] You saw `VP005` fire on the demo and clear after you removed it, and the demo is not committed.
- [ ] A vibepatrol check exists in `.github/workflows/` and is green on `main`.
- [ ] `git ls-files | grep env` lists only `.env.example`.
- [ ] You can explain why a clean scan does not mean "secure".
- [ ] You know the first thing to do if a key leaks: rotate it.

## Next

[Step 8: deploy StudyBuddy](/howtovibe/tutorial/08-deploy/)
